import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  interactionsConfig,
  isCursorShape,
  type CursorShape,
} from "@/config/interactions";
import {
  FINE_POINTER_QUERY,
  REDUCED_MOTION_QUERY,
  canUseEnhancedMotion,
  subscribeMedia,
} from "@/lib/interactionMedia";

const TILE_SELECTOR = "[data-cursor-shape]";
const HOVER_SELECTOR = "a, button, [role='button'], [role='tab']";
const TEXT_SELECTOR =
  "input, textarea, select, [contenteditable='true'], iframe";

function stampDefaultTileShapes() {
  for (const [selector, shape] of Object.entries(interactionsConfig.tileShapes)) {
    document.querySelectorAll(selector).forEach((node) => {
      if (!(node instanceof HTMLElement)) return;
      if (!node.hasAttribute("data-cursor-shape")) {
        node.setAttribute("data-cursor-shape", shape);
      }
    });
  }
}

function makeLine(points: THREE.Vector3[], color: string) {
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity: 1,
  });
  return new THREE.LineLoop(geometry, material);
}

function shapePoints(shape: CursorShape, size: number): THREE.Vector3[] {
  const h = size / 2;
  switch (shape) {
    case "dot":
      return circlePoints(Math.max(3, size * 0.18), 20);
    case "square":
      return [
        new THREE.Vector3(-h, -h, 0),
        new THREE.Vector3(h, -h, 0),
        new THREE.Vector3(h, h, 0),
        new THREE.Vector3(-h, h, 0),
      ];
    case "diamond":
      return [
        new THREE.Vector3(0, -h, 0),
        new THREE.Vector3(h, 0, 0),
        new THREE.Vector3(0, h, 0),
        new THREE.Vector3(-h, 0, 0),
      ];
    case "cross": {
      const a = size * 0.42;
      const b = size * 0.12;
      return [
        new THREE.Vector3(-b, -a, 0),
        new THREE.Vector3(b, -a, 0),
        new THREE.Vector3(b, -b, 0),
        new THREE.Vector3(a, -b, 0),
        new THREE.Vector3(a, b, 0),
        new THREE.Vector3(b, b, 0),
        new THREE.Vector3(b, a, 0),
        new THREE.Vector3(-b, a, 0),
        new THREE.Vector3(-b, b, 0),
        new THREE.Vector3(-a, b, 0),
        new THREE.Vector3(-a, -b, 0),
        new THREE.Vector3(-b, -b, 0),
      ];
    }
    case "hex": {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < 6; i += 1) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        pts.push(new THREE.Vector3(Math.cos(angle) * h, Math.sin(angle) * h, 0));
      }
      return pts;
    }
    case "brackets": {
      const a = h;
      const arm = size * 0.28;
      return [
        new THREE.Vector3(-a, -a + arm, 0),
        new THREE.Vector3(-a, -a, 0),
        new THREE.Vector3(-a + arm, -a, 0),
        new THREE.Vector3(a - arm, -a, 0),
        new THREE.Vector3(a, -a, 0),
        new THREE.Vector3(a, -a + arm, 0),
        new THREE.Vector3(a, a - arm, 0),
        new THREE.Vector3(a, a, 0),
        new THREE.Vector3(a - arm, a, 0),
        new THREE.Vector3(-a + arm, a, 0),
        new THREE.Vector3(-a, a, 0),
        new THREE.Vector3(-a, a - arm, 0),
      ];
    }
    case "ring":
    default:
      return circlePoints(h, 48);
  }
}

function circlePoints(radius: number, segments: number) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < segments; i += 1) {
    const angle = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0));
  }
  return pts;
}

function replaceLine(line: THREE.LineLoop, shape: CursorShape, size: number) {
  line.geometry.dispose();
  line.geometry = new THREE.BufferGeometry().setFromPoints(shapePoints(shape, size));
}

export default function ThreeCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let enabled = canUseEnhancedMotion();
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.OrthographicCamera | null = null;
    let cursorLine: THREE.LineLoop | null = null;
    let trailLine: THREE.LineLoop | null = null;
    let rafId = 0;
    let running = false;

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: pointer.x, y: pointer.y };
    const trail = { x: pointer.x, y: pointer.y };
    let currentSize: number = interactionsConfig.cursor.sizes.default;
    let targetSize: number = interactionsConfig.cursor.sizes.default;
    let currentShape: CursorShape = interactionsConfig.cursor.defaultShape;
    let targetShape: CursorShape = interactionsConfig.cursor.defaultShape;
    let visible = false;

    const setNativeCursorHidden = (hidden: boolean) => {
      document.body.classList.toggle("has-custom-cursor", hidden);
    };

    const readTarget = (node: Element | null) => {
      if (!node) {
        targetShape = interactionsConfig.cursor.defaultShape;
        targetSize = interactionsConfig.cursor.sizes.default;
        return;
      }
      if (node.closest(TEXT_SELECTOR)) {
        visible = false;
        return;
      }
      visible = true;
      const tile = node.closest(TILE_SELECTOR);
      if (tile instanceof HTMLElement) {
        const attr = tile.getAttribute("data-cursor-shape");
        targetShape = isCursorShape(attr)
          ? attr
          : interactionsConfig.cursor.hoverShape;
        targetSize = interactionsConfig.cursor.sizes.tile;
        return;
      }
      if (node.closest(HOVER_SELECTOR)) {
        targetShape = interactionsConfig.cursor.hoverShape;
        targetSize = interactionsConfig.cursor.sizes.hover;
        return;
      }
      targetShape = interactionsConfig.cursor.defaultShape;
      targetSize = interactionsConfig.cursor.sizes.default;
    };

    const resize = () => {
      if (!renderer || !camera) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height, false);
      camera.left = 0;
      camera.right = width;
      camera.top = 0;
      camera.bottom = height;
      camera.updateProjectionMatrix();
    };

    const disposeScene = () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      cursorLine?.geometry.dispose();
      trailLine?.geometry.dispose();
      (cursorLine?.material as THREE.Material | undefined)?.dispose();
      (trailLine?.material as THREE.Material | undefined)?.dispose();
      renderer?.dispose();
      renderer = null;
      scene = null;
      camera = null;
      cursorLine = null;
      trailLine = null;
      canvas.style.display = "none";
      setNativeCursorHidden(false);
    };

    const tick = () => {
      if (!running || !renderer || !scene || !camera || !cursorLine || !trailLine) {
        return;
      }
      const lerp = interactionsConfig.cursor.lerp;
      const trailLerp = interactionsConfig.cursor.trailLerp;
      current.x += (pointer.x - current.x) * lerp;
      current.y += (pointer.y - current.y) * lerp;
      trail.x += (current.x - trail.x) * trailLerp;
      trail.y += (current.y - trail.y) * trailLerp;
      currentSize += (targetSize - currentSize) * 0.2;

      if (currentShape !== targetShape || Math.abs(currentSize - Number(canvas.dataset.cursorSize || 0)) > 0.35) {
        currentShape = targetShape;
        replaceLine(cursorLine, currentShape, currentSize);
        replaceLine(trailLine, currentShape, currentSize * 1.35);
        canvas.dataset.cursorShape = currentShape;
      }

      cursorLine.position.set(current.x, current.y, 0);
      trailLine.position.set(trail.x, trail.y, 0);
      cursorLine.visible = visible;
      trailLine.visible = visible;
      canvas.dataset.cursorX = current.x.toFixed(1);
      canvas.dataset.cursorY = current.y.toFixed(1);
      canvas.dataset.cursorSize = currentSize.toFixed(1);

      if (spotRef.current) {
        spotRef.current.style.left = `${trail.x}px`;
        spotRef.current.style.top = `${trail.y}px`;
        spotRef.current.style.opacity = visible ? "1" : "0";
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    const boot = () => {
      disposeScene();
      enabled = canUseEnhancedMotion();
      if (!enabled) return;
      try {
        bootScene();
      } catch {
        disposeScene();
      }
    };

    const bootScene = () => {

      stampDefaultTileShapes();
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
      } catch {
        canvas.style.display = "none";
        setNativeCursorHidden(false);
        return;
      }
      if (!renderer.getContext()) {
        renderer.dispose();
        renderer = null;
        canvas.style.display = "none";
        setNativeCursorHidden(false);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setClearColor(0x000000, 0);
      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(0, window.innerWidth, 0, window.innerHeight, -10, 10);
      camera.position.z = 1;

      cursorLine = makeLine(
        shapePoints(interactionsConfig.cursor.defaultShape, interactionsConfig.cursor.sizes.default),
        interactionsConfig.cursor.color,
      );
      trailLine = makeLine(
        shapePoints(interactionsConfig.cursor.defaultShape, interactionsConfig.cursor.sizes.default * 1.35),
        interactionsConfig.cursor.trailColor,
      );
      (trailLine.material as THREE.LineBasicMaterial).opacity =
        interactionsConfig.cursor.trailOpacity;
      scene.add(trailLine);
      scene.add(cursorLine);

      canvas.style.display = "block";
      canvas.dataset.cursorShape = currentShape;
      setNativeCursorHidden(true);
      resize();
      running = true;
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      readTarget(event.target instanceof Element ? event.target : null);
    };

    const onLeave = () => {
      visible = false;
    };

    const observer = new MutationObserver(() => {
      if (enabled) stampDefaultTileShapes();
    });

    boot();
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    const reboot = () => boot();
    const unsubMotion = subscribeMedia(REDUCED_MOTION_QUERY, reboot);
    const unsubPointer = subscribeMedia(FINE_POINTER_QUERY, reboot);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
      unsubMotion();
      unsubPointer();
      disposeScene();
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="three-cursor-canvas"
        aria-hidden="true"
      />
      <div className="hud-spotlight" ref={spotRef} />
    </>
  );
}
