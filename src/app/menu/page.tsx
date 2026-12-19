"use client";

// MENU — filter by category, search, add dishes to the order

import { useState } from "react";
import { Search } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import DishCard from "@/components/DishCard";
import { MENU, CATEGORIES } from "@/data/menu";

export default function MenuPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const items = MENU.filter((item) => {
    const inCategory = category === "All" || item.category === category;
    const inSearch = !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
    return inCategory && inSearch;
  });

  // Group the visible dishes by category so each gets a heading
  const groups = CATEGORIES.map((cat) => ({ cat, items: items.filter((i) => i.category === cat) })).filter((g) => g.items.length > 0);

  return (
    <>
      <PageHeader
        eyebrow="Order Online · Pickup or Delivery"
        title="The Menu"
        text="Wood-fired, smoked and made from scratch. Add dishes to your order and check out in under a minute."
        background="/images/chef.jpg"
        photos={["/images/menu/ribeye.jpg", "/images/menu/burger-smash.jpg", "/images/menu/fries.jpg"]}
        chips={["17 signature dishes", "Pickup in 25 min", "Free delivery over $60"]}
      />

      {/* Category bar — sticks under the navbar */}
      <div className="sticky top-[60px] md:top-[72px] z-30 bg-ink/95 backdrop-blur border-b border-brass/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1" data-lenis-prevent>
            {["All", ...CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition ${
                  category === cat ? "bg-brass text-ink font-semibold" : "border border-brass/25 text-cream/75 hover:border-brass/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <label className="relative md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cream/40" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search dishes…" className="field !pl-11 !rounded-full" />
          </label>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-16">
        {groups.length === 0 && <p className="text-center text-cream/60 py-20">No dishes match “{query}”.</p>}

        {groups.map((group) => (
          <div key={group.cat}>
            <div className="flex items-end gap-4 mb-8">
              <h2 className="font-display text-3xl md:text-4xl">{group.cat}</h2>
              <span className="flex-1 h-px bg-brass/20 mb-3" />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {group.items.map((item) => (
                <DishCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
