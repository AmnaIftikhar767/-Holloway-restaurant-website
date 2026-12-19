"use client";

// =====================================================================
// <ScrollMotion> moves an element WITH the scroll (not a one-time fade).
// Scroll down = element moves forward. Scroll up = it moves back.
//
// Example:
//   <ScrollMotion from={{ x: -120, opacity: 0 }} to={{ x: 0, opacity: 1 }}>
//     <h2>Title</h2>
//   </ScrollMotion>
//
// start / end = where in the element's trip across the screen the
// motion happens (0 = just entering at bottom, 1 = leaving at top).
// =====================================================================

import React, { useEffect, useRef } from "react";
import { subscribeScroll, elementProgress, range, mix, ease, prefersReducedMotion } from "./scrollEngine";

type MotionValues = {
  x?: number; // px
  y?: number; // px
  scale?: number;
  rotate?: number; // degrees
  opacity?: number;
  blur?: number; // px
};

type Props = {
  children: React.ReactNode;
  from?: MotionValues;
  to?: MotionValues;
  start?: number;
  end?: number;
  className?: string;
  as?: "div" | "section" | "span";
};

const DEFAULTS: Required<MotionValues> = { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, blur: 0 };

export default function ScrollMotion({
  children,
  from = {},
  to = {},
  start = 0.05,
  end = 0.4,
  className = "",
  as = "div",
}: Props) {
  const outerRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  // Turn the objects into text so the effect only re-runs when values really change
  const fromKey = JSON.stringify(from);
  const toKey = JSON.stringify(to);

  useEffect(() => {
    const el = innerRef.current;
    const measureEl = outerRef.current; // outer box never moves, so we measure it
    if (!el || !measureEl || prefersReducedMotion()) return;

    const a = { ...DEFAULTS, ...JSON.parse(fromKey) };
    const b = { ...DEFAULTS, ...JSON.parse(toKey) };

    return subscribeScroll(() => {
      const t = ease(range(elementProgress(measureEl), start, end));

      const x = mix(a.x, b.x, t);
      const y = mix(a.y, b.y, t);
      const scale = mix(a.scale, b.scale, t);
      const rotate = mix(a.rotate, b.rotate, t);
      const blur = mix(a.blur, b.blur, t);

      el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rotate}deg)`;
      el.style.opacity = String(mix(a.opacity, b.opacity, t));
      el.style.filter = blur > 0.1 ? `blur(${blur}px)` : "none";
    });
  }, [fromKey, toKey, start, end]);

  const Tag = as as React.ElementType;
  return (
    <Tag ref={outerRef} className={className}>
      <div ref={innerRef} className="h-full will-change-transform">
        {children}
      </div>
    </Tag>
  );
}

// =====================================================================
// <CenterToSide> — a heading that starts in the MIDDLE of the screen
// and slides to the LEFT (or right) side as you scroll down.
// =====================================================================

export function CenterToSide({
  children,
  side = "left",
  className = "",
  start = 0.08,
  end = 0.38,
}: {
  children: React.ReactNode;
  side?: "left" | "right";
  className?: string;
  start?: number;
  end?: number;
}) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || prefersReducedMotion()) return;

    return subscribeScroll(() => {
      const t = ease(range(elementProgress(outer), start, end));

      // How far the block must move to sit exactly in the center
      const gap = outer.clientWidth - inner.offsetWidth;
      const centerOffset = (side === "left" ? 1 : -1) * (gap / 2);

      const x = mix(centerOffset, 0, t);
      const scale = mix(1.12, 1, t);
      inner.style.transform = `translate3d(${x}px, 0, 0) scale(${scale})`;
    });
  }, [side, start, end]);

  return (
    <div ref={outerRef} className={`w-full flex ${side === "left" ? "justify-start" : "justify-end"} ${className}`}>
      <div
        ref={innerRef}
        className={`will-change-transform ${side === "left" ? "origin-left text-left" : "origin-right text-right"}`}
      >
        {children}
      </div>
    </div>
  );
}

// =====================================================================
// <WordReveal> — a big sentence whose words light up one by one
// as you scroll through it.
// =====================================================================

export function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLSpanElement>("span"));

    if (prefersReducedMotion()) {
      words.forEach((w) => (w.style.opacity = "1"));
      return;
    }

    return subscribeScroll(() => {
      const t = range(elementProgress(el), 0.2, 0.6);
      const lit = t * words.length;
      words.forEach((w, i) => {
        w.style.opacity = String(0.15 + 0.85 * Math.min(1, Math.max(0, lit - i)));
      });
    });
  }, [text]);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block mr-[0.25em] transition-opacity duration-150" style={{ opacity: 0.15 }}>
          {word}
        </span>
      ))}
    </p>
  );
}

// =====================================================================
// <ScrollSlide> — a row that slides sideways while you scroll
// (used for the reviews strip).
// =====================================================================

export function ScrollSlide({ children, distance = 300, className = "" }: { children: React.ReactNode; distance?: number; className?: string }) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || prefersReducedMotion()) return;

    return subscribeScroll(() => {
      const t = elementProgress(outer);
      inner.style.transform = `translate3d(${mix(distance / 2, -distance / 2, t)}px, 0, 0)`;
    });
  }, [distance]);

  return (
    <div ref={outerRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
