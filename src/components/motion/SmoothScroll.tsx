"use client";

// Gives the whole website a soft, premium "glide" when scrolling (Lenis).
// Turned off automatically for people who prefer reduced motion.

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { prefersReducedMotion } from "./scrollEngine";

let lenis: Lenis | null = null;

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      // Let drawers / modals with their own scroll work normally
      prevent: (node) => !!node.closest(".overflow-y-auto, .overflow-auto, [data-lenis-prevent]"),
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis?.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // New page = start at the top
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
