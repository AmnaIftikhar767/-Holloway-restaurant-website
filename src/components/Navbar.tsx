"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "./CartContext";
import { SITE } from "@/data/site";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Navbar gets a solid background after scrolling a little
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu when the page changes
  useEffect(() => setMobileOpen(false), [pathname]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen ? "bg-ink/90 backdrop-blur-md border-b border-brass/15" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-display text-2xl tracking-wide text-cream">{SITE.name}</span>
          <span className="text-[9px] uppercase tracking-[0.35em] text-brass">American Grill</span>
        </Link>

        <div className="hidden md:flex items-center gap-9">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[11px] uppercase tracking-[0.25em] transition-colors ${
                pathname === link.href ? "text-brass" : "text-cream/80 hover:text-cream"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <Link href="/reservations" className="btn-outline !py-2.5 !px-5">
              Book a Table
            </Link>
          </div>
          <button
            type="button"
            onClick={openCart}
            aria-label="Open cart"
            className="relative w-11 h-11 rounded-full flex items-center justify-center hover:bg-white/10 transition"
          >
            <ShoppingBag className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-brass text-ink text-[10px] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            className="md:hidden w-11 h-11 flex items-center justify-center"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden px-6 pb-8 pt-2 flex flex-col gap-5 border-t border-brass/15">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="font-display text-2xl">
              {link.label}
            </Link>
          ))}
          <Link href="/menu" className="btn-primary mt-2">
            Order Online
          </Link>
        </div>
      )}
    </header>
  );
}
