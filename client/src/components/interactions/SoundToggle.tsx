import { useEffect, useState } from "react";
import {
  isScrollSoundMuted,
  setScrollSoundMuted,
  unlockScrollSound,
} from "@/lib/scrollSoundEngine";
import {
  FINE_POINTER_QUERY,
  REDUCED_MOTION_QUERY,
  canUseEnhancedMotion,
  subscribeMedia,
} from "@/lib/interactionMedia";

const STORAGE_KEY = "airin-scroll-sound";

export default function SoundToggle() {
  const [visible, setVisible] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const initialMuted = stored === "off";
    setMuted(initialMuted);
    setScrollSoundMuted(initialMuted);

    const sync = () => setVisible(canUseEnhancedMotion());
    sync();
    const unsubMotion = subscribeMedia(REDUCED_MOTION_QUERY, sync);
    const unsubPointer = subscribeMedia(FINE_POINTER_QUERY, sync);
    return () => {
      unsubMotion();
      unsubPointer();
    };
  }, []);

  if (!visible) return null;

  const toggle = async () => {
    await unlockScrollSound();
    const next = !isScrollSoundMuted();
    setScrollSoundMuted(next);
    setMuted(next);
    window.localStorage.setItem(STORAGE_KEY, next ? "off" : "on");
  };

  return (
    <button
      type="button"
      className="sound-toggle"
      data-sound-toggle="true"
      aria-pressed={!muted}
      aria-label={muted ? "Unmute scroll sound" : "Mute scroll sound"}
      onClick={() => {
        void toggle();
      }}
    >
      {muted ? "SOUND: OFF" : "SOUND: ON"}
    </button>
  );
}
