import { interactionsConfig } from "@/config/interactions";

type EngineState = {
  context: AudioContext | null;
  master: GainNode | null;
  unlocked: boolean;
  muted: boolean;
  lastY: number;
  lastTime: number;
  velocity: number;
  distance: number;
  lastTickAt: number;
  rampUntil: number;
  rafId: number;
};

const state: EngineState = {
  context: null,
  master: null,
  unlocked: false,
  muted: false,
  lastY: 0,
  lastTime: 0,
  velocity: 0,
  distance: 0,
  lastTickAt: 0,
  rampUntil: 0,
  rafId: 0,
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function ensureContext() {
  if (state.context) return state.context;
  const AudioCtx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  const context = new AudioCtx();
  const master = context.createGain();
  master.gain.value = state.muted ? 0 : interactionsConfig.sound.volume;
  master.connect(context.destination);
  state.context = context;
  state.master = master;
  return context;
}

export function isScrollSoundMuted() {
  return state.muted;
}

export function setScrollSoundMuted(muted: boolean) {
  state.muted = muted;
  if (state.master) {
    state.master.gain.value = muted ? 0 : interactionsConfig.sound.volume;
  }
}

export async function unlockScrollSound() {
  const context = ensureContext();
  if (!context) return;
  if (context.state === "suspended") {
    await context.resume();
  }
  state.unlocked = context.state === "running";
}

function playTick(intensity: number) {
  if (!state.unlocked || state.muted || !state.context || !state.master) return;
  const context = state.context;
  const now = context.currentTime;
  const duration = interactionsConfig.sound.tickDurationMs / 1000;
  const osc = context.createOscillator();
  const gain = context.createGain();
  const filter = context.createBiquadFilter();

  osc.type = "square";
  osc.frequency.value = interactionsConfig.sound.tickFrequencyHz * (0.92 + intensity * 0.16);
  filter.type = "bandpass";
  filter.frequency.value = 2400 + intensity * 1800;
  filter.Q.value = 6;

  const peak = 0.0001 + intensity * 0.9;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(state.master);
  osc.start(now);
  osc.stop(now + duration + 0.01);
}

function tickInterval(velocity: number) {
  const { minIntervalMs, maxIntervalMs, velocityForMaxRate } = interactionsConfig.sound;
  const t = clamp(velocity / velocityForMaxRate, 0, 1);
  return maxIntervalMs + (minIntervalMs - maxIntervalMs) * t;
}

function maybeTick(now: number) {
  const speed = Math.abs(state.velocity);
  if (speed < 0.02 && now > state.rampUntil) return;
  const interval = tickInterval(speed);
  const stepped = state.distance >= interactionsConfig.sound.distanceStepPx;
  if (now - state.lastTickAt < interval && !stepped) return;
  const intensity = clamp(speed / interactionsConfig.sound.velocityForMaxRate, 0.12, 1);
  playTick(intensity);
  state.lastTickAt = now;
  state.distance = 0;
}

function loop(now: number) {
  const dt = Math.max(16, now - (state.lastTime || now));
  state.velocity *= 0.86;
  if (now <= state.rampUntil || Math.abs(state.velocity) > 0.03) {
    maybeTick(now);
  }
  state.lastTime = now;
  if (now <= state.rampUntil + 32 || Math.abs(state.velocity) > 0.02) {
    state.rafId = requestAnimationFrame(loop);
  } else {
    state.rafId = 0;
  }
  void dt;
}

export function noteScrollPosition(scrollY: number) {
  const now = performance.now();
  const dt = Math.max(8, now - (state.lastTime || now));
  const dy = scrollY - state.lastY;
  state.velocity = dy / dt;
  state.distance += Math.abs(dy);
  state.lastY = scrollY;
  state.rampUntil = now + interactionsConfig.sound.rampOutMs;
  maybeTick(now);
  if (!state.rafId) {
    state.rafId = requestAnimationFrame(loop);
  }
}

export function resetScrollSoundTracking() {
  state.lastY = window.scrollY;
  state.lastTime = performance.now();
  state.velocity = 0;
  state.distance = 0;
}

export function destroyScrollSound() {
  if (state.rafId) cancelAnimationFrame(state.rafId);
  state.rafId = 0;
  void state.context?.close();
  state.context = null;
  state.master = null;
  state.unlocked = false;
}
