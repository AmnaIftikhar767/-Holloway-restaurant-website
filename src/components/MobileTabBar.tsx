"use client";

// =====================================================================
// APP-STYLE BOTTOM TAB BAR — shows only on phones / small tablets.
// Home · Menu · (Cart in the middle) · Book · Contact
// On the Menu page a "View order" bar appears above it when the cart has items.
// =====================================================================

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, UtensilsCrossed, ShoppingBag, CalendarDays, MapPin, ChevronRight } from "lucide-react";
import { useCart } from "./CartContext";
import { money } from "@/data/site";

const TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/menu", label: "Menu", icon: UtensilsCrossed },
  { href: "cart", label: "Order", icon: ShoppingBag }, // opens the cart
  { href: "/reservations", label: "Book", icon: CalendarDays },
  { href: "/contact", label: "Visit", icon: MapPin },
];

export default function MobileTabBar() {
  const pathname = usePathname();
  const { count, subtotal, openCart } = useCart();

  if (pathname.startsWith("/admin")) return null;

  const showOrderBar = count > 0 && pathname === "/menu";

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 pointer-events-none">
      {/* "View order" bar (menu page only) */}
      {showOrderBar && (
        <div className="px-3 pb-2 pointer-events-auto">
          <button
            type="button"
            onClick={openCart}
            className="w-full flex items-center justify-between rounded-2xl bg-brass text-ink px-5 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] active:scale-[0.98] transition"
          >
            <span className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-ink text-brass text-xs font-bold flex items-center justify-center">{count}</span>
              <span className="text-sm font-semibold">View order</span>
            </span>
            <span className="flex items-center gap-1 text-sm font-semibold">
              {money(subtotal)} <ChevronRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      )}

      {/* Tab bar */}
      <nav
        className="pointer-events-auto bg-ink/95 backdrop-blur-xl border-t border-brass/15"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="grid grid-cols-5 h-[64px]">
          {TABS.map((tab) => {
            const active = tab.href === pathname;

            // Middle tab = round cart button
            if (tab.href === "cart") {
              return (
                <li key={tab.label} className="flex justify-center">
                  <button
                    type="button"
                    onClick={openCart}
                    aria-label="Open cart"
                    className="relative -mt-5 w-14 h-14 rounded-full bg-brass text-ink flex items-center justify-center shadow-[0_8px_24px_rgba(201,160,99,0.35)] border-4 border-ink active:scale-95 transition"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    {count > 0 && (
                      <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-wine text-cream text-[10px] font-bold flex items-center justify-center">
                        {count}
                      </span>
                    )}
                  </button>
                </li>
              );
            }

            return (
              <li key={tab.label}>
                <Link
                  href={tab.href}
                  className={`h-full flex flex-col items-center justify-center gap-1 transition-colors ${active ? "text-brass" : "text-cream/55"}`}
                >
                  <tab.icon className="w-5 h-5" strokeWidth={active ? 2.2 : 1.6} />
                  <span className="text-[10px] tracking-wide">{tab.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
