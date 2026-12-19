"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail } from "lucide-react";
import { SITE } from "@/data/site";

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="bg-ink border-t border-brass/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-3xl">{SITE.name}</p>
          <p className="text-[10px] uppercase tracking-[0.35em] text-brass mt-1">American Grill</p>
          <p className="text-sm text-cream/60 mt-5 leading-relaxed">{SITE.tagline}.</p>
        </div>

        <div>
          <p className="eyebrow mb-4">Visit</p>
          <ul className="space-y-3 text-sm text-cream/75">
            <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 text-brass flex-shrink-0" />{SITE.address}</li>
            <li className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 text-brass" /><a href={`tel:${SITE.phone}`}>{SITE.phone}</a></li>
            <li className="flex gap-2"><Mail className="w-4 h-4 mt-0.5 text-brass" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Hours</p>
          <ul className="space-y-3 text-sm text-cream/75">
            {SITE.hours.map((h) => (
              <li key={h.days}>
                <span className="block text-cream">{h.days}</span>
                {h.time}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Explore</p>
          <ul className="space-y-3 text-sm text-cream/75">
            <li><Link href="/menu" className="hover:text-brass">Menu & Order Online</Link></li>
            <li><Link href="/reservations" className="hover:text-brass">Reserve a Table</Link></li>
            <li><Link href="/contact" className="hover:text-brass">Contact & Location</Link></li>
            <li><a href={SITE.social.instagram} target="_blank" rel="noreferrer" className="hover:text-brass">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brass/10 py-6 text-center text-xs text-cream/40">
        © {new Date().getFullYear()} {SITE.fullName}. All rights reserved.
      </div>
    </footer>
  );
}
