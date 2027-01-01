export const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const TOUCH_QUERY = "(hover: none), (pointer: coarse)";

export function prefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function hasFinePointer(): boolean {
  if (window.matchMedia("(pointer: fine)").matches) return true;
  // Some Linux / automation Chromium builds report neither fine nor coarse.
  // If the device has no touch points, keep the desktop interaction layer.
  return navigator.maxTouchPoints === 0 && !window.matchMedia("(pointer: coarse)").matches;
}

export function isTouchLike(): boolean {
  if (window.matchMedia("(pointer: coarse)").matches && !window.matchMedia("(pointer: fine)").matches) {
    return true;
  }
  if (navigator.maxTouchPoints > 0 && !window.matchMedia("(pointer: fine)").matches) {
    return true;
  }
  return false;
}

export function canUseEnhancedMotion(): boolean {
  return !prefersReducedMotion() && hasFinePointer() && !isTouchLike();
}

export function subscribeMedia(query: string, onChange: () => void): () => void {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
