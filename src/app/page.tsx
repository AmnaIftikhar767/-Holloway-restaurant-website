"use client";

// =====================================================================
// HOME PAGE — scroll story header, then sections that move with scroll
// =====================================================================

import Link from "next/link";
import { Flame, Clock, Star, ArrowRight } from "lucide-react";
import HeroStory from "@/components/HeroStory";
import DishCard from "@/components/DishCard";
import ScrollMotion, { CenterToSide, WordReveal, ScrollSlide } from "@/components/motion/ScrollMotion";
import { MENU } from "@/data/menu";
import { SITE } from "@/data/site";

const STATS = [
  { icon: Flame, value: "28", label: "Days dry-aged beef" },
  { icon: Clock, value: "14", label: "Hours of oak smoke" },
  { icon: Star, value: "4.9", label: "Guest rating" },
];

const REVIEWS = [
  { name: "Jessica M.", text: "The ribeye was the best steak I've had in Manhattan. Service felt like a private dining room." },
  { name: "Daniel R.", text: "Brisket melts like butter. Ordered pickup on a Friday and it was hot and perfectly packed." },
  { name: "Priya S.", text: "Booked our anniversary online in two minutes. They even brought a candle with dessert." },
  { name: "Marcus T.", text: "That smash burger is dangerous. Truffle fries are a must. Already planning the next visit." },
];

export default function HomePage() {
  const featured = MENU.filter((item) => item.featured);

  return (
    <>
      <HeroStory />

      {/* SIGNATURE DISHES */}
      <section className="py-24 md:py-32 bg-ink overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <CenterToSide side="left" className="mb-14">
            <span className="eyebrow mb-3">From the Fire</span>
            <h2 className="font-display text-4xl md:text-6xl">Signature Plates</h2>
          </CenterToSide>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item, i) => (
              <ScrollMotion key={item.id} from={{ y: 140 + i * 40, opacity: 0 }} to={{ y: 0, opacity: 1 }} start={0.02} end={0.32 + i * 0.04}>
                <DishCard item={item} />
              </ScrollMotion>
            ))}
          </div>

          <ScrollMotion from={{ y: 40, opacity: 0 }} to={{ y: 0, opacity: 1 }} start={0.1} end={0.4} className="text-center mt-14">
            <Link href="/menu" className="btn-primary">
              View Full Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollMotion>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="py-28 md:py-40 px-6 bg-oxblood">
        <WordReveal
          text="Fire, smoke and patience. No shortcuts — just honest American cooking, the way it was meant to be."
          className="max-w-5xl mx-auto font-display text-3xl sm:text-5xl lg:text-6xl leading-tight text-center"
        />
      </section>

      {/* OUR STORY */}
      <section className="py-24 md:py-32 bg-ink overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid gap-12 lg:grid-cols-2 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-brass/20">
            <ScrollMotion from={{ scale: 1.3 }} to={{ scale: 1 }} start={0} end={0.6} className="w-full h-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/interior.jpg" alt="Holloway dining room" className="w-full h-full object-cover" />
            </ScrollMotion>
          </div>

          <ScrollMotion from={{ x: 160, opacity: 0 }} to={{ x: 0, opacity: 1 }} start={0.05} end={0.4}>
            <span className="eyebrow mb-3">Since 1998</span>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">A SoHo dining room built around an open fire</h2>
            <p className="text-cream/70 mt-5 leading-relaxed">
              Holloway began as a twelve-seat grill on Mercer Street. Today our oak-burning hearth still sits at the heart of
              the room — every steak, burger and rack of ribs passes through its flames.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-10">
              {STATS.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-brass/20 p-4 text-center">
                  <stat.icon className="w-5 h-5 text-brass mx-auto" />
                  <p className="font-display text-3xl mt-2">{stat.value}</p>
                  <p className="text-[10px] uppercase tracking-widest text-cream/50 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </ScrollMotion>
        </div>
      </section>

      {/* CHEF BANNER */}
      <section className="relative h-[80vh] overflow-hidden">
        <ScrollMotion from={{ scale: 1.25, y: -60 }} to={{ scale: 1, y: 60 }} start={0} end={1} className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/chef.jpg" alt="Chef plating a steak" className="w-full h-full object-cover" />
        </ScrollMotion>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
        <div className="relative h-full max-w-7xl mx-auto px-5 sm:px-8 flex items-center">
          <ScrollMotion from={{ x: -140, opacity: 0 }} to={{ x: 0, opacity: 1 }} start={0.15} end={0.45} className="max-w-lg">
            <span className="eyebrow mb-3">The Kitchen</span>
            <blockquote className="font-display text-3xl md:text-5xl leading-tight">
              &ldquo;Great beef needs only three things: salt, fire and time.&rdquo;
            </blockquote>
            <p className="mt-5 text-sm uppercase tracking-[0.25em] text-brass">— Executive Chef</p>
          </ScrollMotion>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 bg-char overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <CenterToSide side="right" className="mb-12">
            <span className="eyebrow mb-3">Guest Notes</span>
            <h2 className="font-display text-4xl md:text-5xl">What New York Says</h2>
          </CenterToSide>
        </div>
        <ScrollSlide distance={500}>
          <div className="flex gap-6 w-max px-6">
            {[...REVIEWS, ...REVIEWS].map((review, i) => (
              <div key={i} className="w-[300px] sm:w-[380px] rounded-2xl bg-ink border border-brass/15 p-7">
                <div className="flex gap-1 text-brass">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-brass" />
                  ))}
                </div>
                <p className="font-display text-lg mt-4 leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                <p className="mt-5 text-xs uppercase tracking-widest text-cream/50">{review.name}</p>
              </div>
            ))}
          </div>
        </ScrollSlide>
      </section>

      {/* RESERVE CTA */}
      <section className="py-24 md:py-32 bg-cream text-ink overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <ScrollMotion from={{ y: 80, opacity: 0, scale: 0.95 }} to={{ y: 0, opacity: 1, scale: 1 }} start={0.05} end={0.4}>
            <span className="block text-[11px] uppercase tracking-[0.35em] text-wine mb-3">Join Us Tonight</span>
            <h2 className="font-display text-4xl md:text-6xl">Pull up a chair by the fire</h2>
            <p className="mt-5 text-ink/65 max-w-xl mx-auto">
              Open daily · {SITE.address}
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <Link href="/reservations" className="btn-primary !bg-wine !text-cream">Reserve a Table</Link>
              <Link href="/menu" className="btn-outline !border-wine/40 !text-wine">Order for Pickup</Link>
            </div>
          </ScrollMotion>
        </div>
      </section>
    </>
  );
}
