"use client";

// =====================================================================
// HOME HEADER STORY (scroll controlled)
//   Act 1 — deep red: big text left, burger right
//   Act 2 — cream: burger opens into its layers, labels appear
//   Act 3 — cream: plated steak + "Your table is waiting" + buttons
// Scrolling up plays everything backwards.
// =====================================================================

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { subscribeScroll, clamp, range, mix, ease, prefersReducedMotion } from "./motion/scrollEngine";

// Labels for the burger layers (top -> bottom). y = % height of the image.
// If your burger image has different spacing, adjust the y values.
const LAYERS = [
  { y: 11, side: "left", title: "Toasted Brioche", note: "Baked every morning" },
  { y: 26, side: "right", title: "Crisp Lettuce", note: "Local farm greens" },
  { y: 38, side: "left", title: "Vine Tomato", note: "Sliced to order" },
  { y: 50, side: "right", title: "Red Onion & Pickles", note: "House-pickled" },
  { y: 63, side: "left", title: "Aged Cheddar", note: "Vermont, 2 years" },
  { y: 75, side: "right", title: "Dry-Aged Beef", note: "28 days, wood-fired" },
  { y: 90, side: "left", title: "Brioche Heel", note: "Butter-griddled" },
] as const;

const OXBLOOD = [74, 20, 16];
const CREAM = [244, 236, 224];

function colorMix(a: number[], b: number[], t: number) {
  return `rgb(${a.map((v, i) => Math.round(mix(v, b[i], t))).join(",")})`;
}

function place(el: HTMLElement | null, transform: string, opacity: number) {
  if (!el) return;
  el.style.transform = transform;
  el.style.opacity = String(opacity);
  el.style.pointerEvents = opacity > 0.6 ? "auto" : "none";
}

export default function HeroStory() {
  const trackRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const textA = useRef<HTMLDivElement | null>(null);
  const textB = useRef<HTMLDivElement | null>(null);
  const textC = useRef<HTMLDivElement | null>(null);
  const burger = useRef<HTMLDivElement | null>(null);
  const exploded = useRef<HTMLDivElement | null>(null);
  const plate = useRef<HTMLDivElement | null>(null);
  const cue = useRef<HTMLDivElement | null>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    return subscribeScroll(() => {
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const rect = track.getBoundingClientRect();
      const p = clamp(-rect.top / (rect.height - window.innerHeight));
      const desktop = window.innerWidth >= 768;
      const sideX = desktop ? window.innerWidth * 0.2 : 0;

      // Background: deep red -> cream
      const light = ease(range(p, 0.2, 0.34));
      stage.style.backgroundColor = colorMix(OXBLOOD, CREAM, light);
      stage.style.color = light > 0.5 ? "#15100D" : "#F4ECE0";

      // ---- Act 1 ----
      // Visible from the start, then slides up and away
      const aOut = ease(range(p, 0.14, 0.24));
      place(textA.current, `translate3d(0, ${mix(0, -120, aOut)}px, 0)`, 1 - aOut);
      if (cue.current) cue.current.style.opacity = String(1 - range(p, 0, 0.06));

      const center = ease(range(p, 0.14, 0.3));
      const bob = Math.sin(p * 40) * 10 * (1 - center);
      const burgerFade = 1 - ease(range(p, 0.28, 0.35));
      place(
        burger.current,
        `translate3d(${mix(sideX, 0, center)}px, ${bob}px, 0) rotate(${mix(-8, 0, center)}deg) scale(${mix(1, 0.8, center)})`,
        burgerFade
      );

      // ---- Act 2: explode ----
      const exIn = ease(range(p, 0.28, 0.42));
      const exOut = ease(range(p, 0.66, 0.76));
      place(
        exploded.current,
        `translate3d(0, ${window.innerHeight * 0.05 + mix(0, 60, exOut)}px, 0) scale(${mix(0.45, desktop ? 0.86 : 0.66, exIn) * mix(1, 0.4, exOut)})`,
        exIn * (1 - exOut)
      );

      const bIn = ease(range(p, 0.33, 0.42));
      const bOut = ease(range(p, 0.63, 0.7));
      place(textB.current, `translate3d(0, ${mix(40, 0, bIn) + mix(0, -50, bOut)}px, 0)`, bIn * (1 - bOut));

      labelRefs.current.forEach((el, i) => {
        const start = 0.4 + i * 0.025;
        const lIn = ease(range(p, start, start + 0.05));
        const lOut = ease(range(p, 0.62, 0.67));
        const dir = LAYERS[i].side === "left" ? -1 : 1;
        place(el, `translate3d(${dir * mix(40, 0, lIn)}px, -50%, 0)`, lIn * (1 - lOut));
      });

      // ---- Act 3: plated steak ----
      const pIn = ease(range(p, 0.7, 0.86));
      place(plate.current, `translate3d(0, ${mix(160, 40, pIn)}px, 0) scale(${mix(0.6, desktop ? 1 : 0.8, pIn)}) rotate(${mix(-12, 0, pIn)}deg)`, pIn);

      const cIn = ease(range(p, 0.78, 0.9));
      place(textC.current, `translate3d(0, ${mix(50, 0, cIn)}px, 0)`, cIn);

      // Chapter dots on the right
      const act = p < 0.3 ? 0 : p < 0.68 ? 1 : 2;
      dotRefs.current.forEach((dot, i) => {
        if (!dot) return;
        dot.style.height = i === act ? "28px" : "8px";
        dot.style.opacity = i === act ? "1" : "0.35";
      });
    });
  }, []);

  return (
    <section ref={trackRef} className="relative h-[560vh]">
      <div ref={stageRef} className="sticky top-0 h-screen w-full overflow-hidden" style={{ backgroundColor: "rgb(74,20,16)", color: "#F4ECE0" }}>
        {/* Soft light behind the food */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_60%_50%,rgba(217,119,47,0.18),transparent_55%)]" />

        {/* ---------- FOOD AREA ---------- */}
        <div className="absolute left-1/2 top-[62%] md:top-[54%] -translate-x-1/2 -translate-y-1/2 h-[44vh] md:h-[74vh] aspect-square">
          {/* Act 1 — burger */}
          <div ref={burger} className="absolute inset-0 flex items-center justify-center will-change-transform">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hero/burger.png" alt="Holloway signature burger" className="w-[85%] h-auto drop-shadow-[0_40px_40px_rgba(0,0,0,0.5)]" />
          </div>

          {/* Act 2 — exploded burger + labels */}
          <div ref={exploded} className="absolute inset-0 flex justify-center will-change-transform opacity-0">
            <div className="relative h-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/hero/burger-exploded.png" alt="Burger layers" className="h-full w-auto drop-shadow-[0_25px_30px_rgba(74,20,16,0.25)]" />

              {LAYERS.map((layer, i) => (
                <div
                  key={layer.title}
                  ref={(el) => {
                    labelRefs.current[i] = el;
                  }}
                  className="absolute opacity-0 will-change-transform"
                  style={{
                    top: `${layer.y}%`,
                    ...(layer.side === "left" ? { right: "96%" } : { left: "96%" }),
                  }}
                >
                  <div className={`flex items-center gap-2 ${layer.side === "left" ? "flex-row-reverse" : ""}`}>
                    <span className="w-2 h-2 rounded-full bg-wine ring-4 ring-wine/15 flex-shrink-0" />
                    <span className="hidden md:block w-14 h-px bg-wine/40" />
                    <div className={`whitespace-nowrap ${layer.side === "left" ? "text-right" : ""}`}>
                      <p className="font-display text-[13px] md:text-lg leading-tight text-ink">{layer.title}</p>
                      <p className="hidden md:block text-[10px] uppercase tracking-[0.2em] text-wine/70">{layer.note}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Act 3 — plated steak */}
          <div ref={plate} className="absolute -inset-[12%] flex items-center justify-center will-change-transform opacity-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hero/steak-plate.png" alt="Ribeye steak plate" className="w-full h-auto drop-shadow-[0_30px_40px_rgba(74,20,16,0.3)]" />
          </div>
        </div>

        {/* ---------- Act 1 text ---------- */}
        <div className="absolute inset-x-6 top-28 md:top-1/2 md:-translate-y-1/2 md:left-16 lg:left-28 md:right-auto md:max-w-lg">
          <div ref={textA} className="will-change-transform">
            <span className="eyebrow mb-4">Chapter 01 — The Burger</span>
            <h1 className="font-display text-5xl md:text-8xl leading-[0.92]">
              Love at <br />first <span className="italic text-brass">bite.</span>
            </h1>
            <p className="mt-5 max-w-sm text-sm md:text-base opacity-75 font-light leading-relaxed">
              Wood-fired steaks, smash burgers and 14-hour smokehouse BBQ in the heart of New York.
            </p>
            <div className="hidden md:flex gap-3 mt-8">
              <Link href="/menu" className="btn-primary">Order Online</Link>
              <Link href="/reservations" className="btn-outline">Book a Table</Link>
            </div>
          </div>
        </div>

        {/* ---------- Act 2 title ---------- */}
        <div className="absolute inset-x-6 top-24 md:top-[96px] text-center pointer-events-none">
          <div ref={textB} className="opacity-0 will-change-transform">
            <span className="block text-[11px] uppercase tracking-[0.35em] text-wine mb-2">Chapter 02 — The Craft</span>
            <h2 className="font-display text-3xl md:text-5xl">
              Built <span className="italic text-wine">layer</span> by layer
            </h2>
          </div>
        </div>

        {/* ---------- Act 3 text ---------- */}
        <div className="absolute inset-x-6 top-24 md:top-[96px] text-center">
          <div ref={textC} className="opacity-0 will-change-transform">
            <span className="block text-[11px] uppercase tracking-[0.35em] text-wine mb-2">Chapter 03 — The Table</span>
            <h2 className="font-display text-4xl md:text-6xl leading-tight">
              Your table <span className="italic text-wine">is waiting.</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <Link href="/reservations" className="btn-primary !bg-wine !text-cream">Reserve a Table</Link>
              <Link href="/menu" className="btn-outline !border-wine/40 !text-wine">See the Menu</Link>
            </div>
          </div>
        </div>

        {/* Chapter dots */}
        <div className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-2 items-center">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              ref={(el) => {
                dotRefs.current[i] = el;
              }}
              className="w-[3px] rounded-full bg-current transition-all duration-300"
              style={{ height: i === 0 ? 28 : 8, opacity: i === 0 ? 1 : 0.35 }}
            />
          ))}
        </div>

        {/* Scroll hint */}
        <div ref={cue} className="absolute bottom-8 inset-x-0 flex flex-col items-center gap-1 text-brass pointer-events-none">
          <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
