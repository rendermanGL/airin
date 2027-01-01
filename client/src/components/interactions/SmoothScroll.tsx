import { useEffect } from "react";
import { useLocation } from "wouter";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { interactionsConfig } from "@/config/interactions";
import {
  REDUCED_MOTION_QUERY,
  TOUCH_QUERY,
  canUseEnhancedMotion,
  subscribeMedia,
} from "@/lib/interactionMedia";

declare global {
  interface Window {
    __airinLenis?: Lenis;
  }
}

function shouldUseNativeScroll() {
  return !canUseEnhancedMotion();
}

export default function SmoothScroll() {
  const [location] = useLocation();

  useEffect(() => {
    let lenis: Lenis | null = null;
    let rafId = 0;
    let running = false;

    const stop = () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      lenis?.destroy();
      lenis = null;
      window.__airinLenis = undefined;
      document.documentElement.classList.remove("lenis-enabled");
    };

    const start = () => {
      stop();
      if (shouldUseNativeScroll()) {
        document.documentElement.style.scrollBehavior = "auto";
        return;
      }

      document.documentElement.style.scrollBehavior = "auto";
      lenis = new Lenis({
        autoRaf: false,
        duration: interactionsConfig.smoothScroll.duration,
        easing: interactionsConfig.smoothScroll.easing,
        smoothWheel: true,
        wheelMultiplier: interactionsConfig.smoothScroll.wheelMultiplier,
        touchMultiplier: interactionsConfig.smoothScroll.touchMultiplier,
        syncTouch: false,
        anchors: true,
      });
      window.__airinLenis = lenis;
      document.documentElement.classList.add("lenis-enabled");

      running = true;
      const raf = (time: number) => {
        if (!running || !lenis) return;
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    start();

    const onMedia = () => start();
    const unsubMotion = subscribeMedia(REDUCED_MOTION_QUERY, onMedia);
    const unsubTouch = subscribeMedia(TOUCH_QUERY, onMedia);

    return () => {
      unsubMotion();
      unsubTouch();
      stop();
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const target = document.querySelector(hash);
      if (target instanceof HTMLElement) {
        if (window.__airinLenis) {
          window.__airinLenis.scrollTo(target, { offset: -72 });
        } else {
          target.scrollIntoView();
        }
        return;
      }
    }

    if (window.__airinLenis) {
      window.__airinLenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return null;
}
