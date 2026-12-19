"use client";

import { Plus } from "lucide-react";
import { useCart } from "./CartContext";
import type { MenuItem } from "@/data/menu";
import { money } from "@/data/site";

export default function DishCard({ item }: { item: MenuItem }) {
  const { add } = useCart();

  return (
    <article className="group h-full flex flex-col rounded-2xl overflow-hidden bg-char border border-brass/15 hover:border-brass/40 transition-colors">
      <div className="relative aspect-square overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        {item.tags?.map((tag) => (
          <span key={tag} className="absolute top-3 left-3 px-3 py-1 rounded-full bg-ink/80 backdrop-blur text-[10px] uppercase tracking-widest text-brass">
            {tag}
          </span>
        ))}
      </div>
      <div className="flex-1 flex flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-tight">{item.name}</h3>
          <span className="text-brass font-medium">{money(item.price)}</span>
        </div>
        <p className="text-sm text-cream/60 mt-2 leading-relaxed flex-1">{item.description}</p>
        <button
          type="button"
          onClick={() => add(item.id)}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-brass/40 py-2.5 text-[11px] uppercase tracking-[0.2em] hover:bg-brass hover:text-ink transition-colors"
        >
          <Plus className="w-4 h-4" /> Add to Order
        </button>
      </div>
    </article>
  );
}
