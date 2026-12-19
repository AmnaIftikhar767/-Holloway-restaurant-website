"use client";

// =====================================================================
// PAGE HEADER for inner pages (Menu, Reservations, Contact, Checkout...)
// - Full-width background photo that slowly zooms while scrolling
// - Text on the left, a floating photo collage on the right
// =====================================================================

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ScrollMotion from "./motion/ScrollMotion";

type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  background?: string; // wide photo behind everything
  photos?: string[]; // 1–3 dish photos for the collage on the right
  chips?: string[]; // small info pills under the text
};

export default function PageHeader({
  eyebrow,
  title,
  text,
  background = "/images/interior.jpg",
  photos = [],
  chips = [],
}: Props) {
  const [big, small, tiny] = photos;

  return (
    <section className="relative overflow-hidden bg-ink">
      {/* Background photo with slow zoom */}
      <ScrollMotion from={{ scale: 1.15 }} to={{ scale: 1 }} start={0.4} end={1} className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={background} alt="" className="w-full h-full object-cover" />
      </ScrollMotion>

      {/* Dark layers so text is always readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(217,119,47,0.18),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-12 md:pt-40 md:pb-24 grid gap-12 lg:grid-cols-[1.1fr_1fr] items-center md:min-h-[620px]">
        {/* ---------- Text ---------- */}
        <ScrollMotion from={{ y: 0, opacity: 1 }} to={{ y: -60, opacity: 0.2 }} start={0.45} end={1}>
          {/* Breadcrumb */}
          <nav className="hidden md:flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-cream/50 mb-6">
            <Link href="/" className="hover:text-brass">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-cream/80">{title}</span>
          </nav>

          <span className="eyebrow mb-4">{eyebrow}</span>
          <h1 className="font-display text-[2.6rem] md:text-7xl lg:text-8xl leading-[0.95]">{title}</h1>
          <span className="block w-20 h-px bg-brass mt-7" />
          {text && <p className="mt-6 max-w-lg text-cream/75 leading-relaxed">{text}</p>}

          {chips.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-7">
              {chips.map((chip) => (
                <span key={chip} className="rounded-full border border-brass/30 bg-ink/50 backdrop-blur px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-cream/80">
                  {chip}
                </span>
              ))}
            </div>
          )}
          {/* Small photo row on phones and tablets */}
          {photos.length > 0 && (
            <div className="lg:hidden flex gap-3 mt-8">
              {photos.map((src) => (
                <Photo key={src} src={src} className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl" />
              ))}
            </div>
          )}
        </ScrollMotion>

        {/* ---------- Photo collage (desktop) ---------- */}
        {big && (
          <div className="relative hidden lg:block h-[460px]">
            <ScrollMotion from={{ y: 0, rotate: 3 }} to={{ y: -90, rotate: 6 }} start={0.4} end={1} className="absolute right-0 top-0 w-[300px] h-[380px]">
              <Photo src={big} className="w-full h-full rounded-[28px]" />
            </ScrollMotion>

            {small && (
              <ScrollMotion from={{ y: 0, rotate: -5 }} to={{ y: -30, rotate: -9 }} start={0.4} end={1} className="absolute left-6 bottom-0 w-[230px] h-[270px]">
                <Photo src={small} className="w-full h-full rounded-[24px]" />
              </ScrollMotion>
            )}

            {tiny && (
              <ScrollMotion from={{ y: 0, scale: 1 }} to={{ y: -140, scale: 1.08 }} start={0.4} end={1} className="absolute left-20 top-4 w-[140px] h-[140px]">
                <Photo src={tiny} className="w-full h-full rounded-full" />
              </ScrollMotion>
            )}

            {/* Little gold badge */}
            <div className="absolute right-[250px] bottom-16 w-24 h-24 rounded-full bg-brass text-ink flex flex-col items-center justify-center text-center shadow-2xl rotate-[-12deg]">
              <span className="font-display text-2xl leading-none">1998</span>
              <span className="text-[8px] uppercase tracking-[0.2em] mt-1">Since</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom gold line */}
      <div className="relative h-px bg-gradient-to-r from-transparent via-brass/50 to-transparent" />
    </section>
  );
}

function Photo({ src, className }: { src: string; className: string }) {
  return (
    <div className={`overflow-hidden border border-brass/30 shadow-[0_30px_60px_rgba(0,0,0,0.55)] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="w-full h-full object-cover" />
    </div>
  );
}
