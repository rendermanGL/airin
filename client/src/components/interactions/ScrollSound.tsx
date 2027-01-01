import { useEffect } from "react";
import {
  destroyScrollSound,
  noteScrollPosition,
  resetScrollSoundTracking,
  unlockScrollSound,
} from "@/lib/scrollSoundEngine";
import {
  FINE_POINTER_QUERY,
  REDUCED_MOTION_QUERY,
  canUseEnhancedMotion,
  subscribeMedia,
} from "@/lib/interactionMedia";

export default function ScrollSound() {
  useEffect(() => {
    let active = false;

    const onScroll = () => {
      if (!active) return;
      noteScrollPosition(window.__airinLenis?.scroll ?? window.scrollY);
    };

    const unlock = () => {
      void unlockScrollSound();
    };

    const start = () => {
      stop();
      if (!canUseEnhancedMotion()) return;
      active = true;
      resetScrollSoundTracking();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointerdown", unlock, { passive: true });
      window.addEventListener("keydown", unlock);
      window.addEventListener("wheel", unlock, { passive: true });
      window.addEventListener("touchstart", unlock, { passive: true });
    };

    const stop = () => {
      active = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("wheel", unlock);
      window.removeEventListener("touchstart", unlock);
    };

    start();
    const unsubMotion = subscribeMedia(REDUCED_MOTION_QUERY, start);
    const unsubPointer = subscribeMedia(FINE_POINTER_QUERY, start);

    return () => {
      unsubMotion();
      unsubPointer();
      stop();
      destroyScrollSound();
    };
  }, []);

  return null;
}
