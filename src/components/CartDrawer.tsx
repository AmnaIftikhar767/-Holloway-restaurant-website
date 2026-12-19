"use client";

import Link from "next/link";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";
import { findItem } from "@/data/menu";
import { money } from "@/data/site";

export default function CartDrawer() {
  const { lines, subtotal, isOpen, closeCart, setQty } = useCart();

  return (
    <>
      {/* Dark overlay */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />

      {/* Drawer */}
      {/* Phones: sheet that slides up from the bottom. Desktop: drawer from the right */}
      <aside
        className={`fixed z-[70] bg-char flex flex-col transition-transform duration-300 ease-out
          inset-x-0 bottom-0 max-h-[88vh] rounded-t-[28px] border-t border-brass/20
          md:inset-x-auto md:top-0 md:right-0 md:bottom-auto md:h-full md:max-h-none md:w-full md:max-w-md md:rounded-none md:border-t-0 md:border-l ${
          isOpen ? "translate-y-0 md:translate-x-0" : "translate-y-full md:translate-y-0 md:translate-x-full"
        }`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        aria-hidden={!isOpen}
      >
        {/* Grab handle (phones) */}
        <div className="md:hidden flex justify-center pt-3">
          <span className="w-10 h-1.5 rounded-full bg-cream/20" />
        </div>
        <div className="flex items-center justify-between px-6 h-[60px] md:h-[72px] border-b border-brass/15">
          <h2 className="font-display text-2xl">Your Order</h2>
          <button type="button" onClick={closeCart} aria-label="Close cart" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8 py-14 gap-4">
            <ShoppingBag className="w-10 h-10 text-brass" />
            <p className="text-cream/70">Your basket is empty.</p>
            <Link href="/menu" onClick={closeCart} className="btn-primary">
              Browse the Menu
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4" data-lenis-prevent>
              {lines.map((line) => {
                const item = findItem(line.id);
                if (!item) return null;
                return (
                  <div key={line.id} className="flex gap-4 items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-lg leading-tight">{item.name}</p>
                      <p className="text-sm text-brass">{money(item.price)}</p>
                      <div className="mt-2 inline-flex items-center gap-3 rounded-full border border-brass/30 px-2 py-1">
                        <button type="button" aria-label="Less" onClick={() => setQty(line.id, line.qty - 1)}>
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm w-5 text-center">{line.qty}</span>
                        <button type="button" aria-label="More" onClick={() => setQty(line.id, line.qty + 1)}>
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm">{money(item.price * line.qty)}</p>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-brass/15 px-6 py-5 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-cream/70">Subtotal</span>
                <span className="font-semibold">{money(subtotal)}</span>
              </div>
              <p className="text-xs text-cream/50">Tax and delivery are added at checkout.</p>
              <Link href="/checkout" onClick={closeCart} className="btn-primary w-full">
                Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
