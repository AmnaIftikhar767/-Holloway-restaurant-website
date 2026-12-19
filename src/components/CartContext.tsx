"use client";

// =====================================================================
// CART — keeps the order basket. Saved in the browser so it survives
// a page refresh.
// =====================================================================

import React, { createContext, useContext, useEffect, useState } from "react";
import { findItem } from "@/data/menu";
import { SITE } from "@/data/site";

export type CartLine = { id: string; qty: number };

type CartContextType = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextType | null>(null);
const STORAGE_KEY = "holloway-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Load saved cart once
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setLines(JSON.parse(saved));
    } catch {
      // ignore broken storage
    }
    setLoaded(true);
  }, []);

  // Save cart whenever it changes
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // storage may be blocked (private mode)
    }
  }, [lines, loaded]);

  function add(id: string) {
    setLines((prev) => {
      const found = prev.find((l) => l.id === id);
      if (found) return prev.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { id, qty: 1 }];
    });
    setIsOpen(true);
  }

  function setQty(id: string, qty: number) {
    setLines((prev) => (qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty } : l))));
  }

  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + (findItem(l.id)?.price ?? 0) * l.qty, 0);

  return (
    <CartContext.Provider
      value={{
        lines,
        count,
        subtotal,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        add,
        setQty,
        clear: () => setLines([]),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

// Works out tax, delivery and total for a given subtotal
export function orderTotals(subtotal: number, type: "pickup" | "delivery") {
  const tax = Math.round(subtotal * SITE.taxRate * 100) / 100;
  const delivery = type === "delivery" && subtotal < SITE.freeDeliveryOver && subtotal > 0 ? SITE.deliveryFee : 0;
  return { tax, delivery, total: Math.round((subtotal + tax + delivery) * 100) / 100 };
}
