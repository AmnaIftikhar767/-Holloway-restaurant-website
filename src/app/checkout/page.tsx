"use client";

// CHECKOUT — pickup or delivery, customer details, then the order is saved

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Store, Truck } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { useCart, orderTotals } from "@/components/CartContext";
import { findItem } from "@/data/menu";
import { SITE, money } from "@/data/site";

export default function CheckoutPage() {
  const router = useRouter();
  const { lines, subtotal, clear } = useCart();
  const [type, setType] = useState<"pickup" | "delivery">("pickup");
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", time: "ASAP", notes: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const totals = orderTotals(subtotal, type);

  function update(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSending(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type, items: lines }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      clear();
      router.push(`/order/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setSending(false);
    }
  }

  if (lines.length === 0) {
    return (
      <>
        <PageHeader eyebrow="Checkout" title="Your basket is empty" background="/images/chef.jpg" photos={["/images/menu/burger-bbq.jpg", "/images/menu/wings.jpg"]} />
        <div className="py-24 text-center">
          <Link href="/menu" className="btn-primary">Browse the Menu</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader eyebrow="Checkout" title="Complete Your Order" text="Almost there — tell us how you would like it and we will fire up the grill." background="/images/chef.jpg" photos={["/images/menu/burger-bbq.jpg", "/images/menu/fries.jpg", "/images/menu/milkshake.jpg"]} chips={["Pay on pickup or delivery"]} />

      <form onSubmit={placeOrder} className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid gap-10 lg:grid-cols-[1fr_400px]">
        {/* ---------- Left: details ---------- */}
        <div className="space-y-10">
          <div>
            <p className="eyebrow mb-4">1 · How would you like it?</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "pickup" as const, icon: Store, title: "Pickup", note: "Ready in 25–35 min" },
                { value: "delivery" as const, icon: Truck, title: "Delivery", note: `Free over ${money(SITE.freeDeliveryOver)}` },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setType(opt.value)}
                  className={`rounded-2xl border p-5 text-left transition ${type === opt.value ? "border-brass bg-brass/10" : "border-brass/20 hover:border-brass/50"}`}
                >
                  <opt.icon className="w-6 h-6 text-brass" />
                  <p className="font-display text-xl mt-3">{opt.title}</p>
                  <p className="text-xs text-cream/55 mt-1">{opt.note}</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-4">2 · Your details</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label" htmlFor="name">Full name</label>
                <input id="name" required className="field" value={form.name} onChange={(e) => update("name", e.target.value)} />
              </div>
              <div>
                <label className="label" htmlFor="phone">Phone</label>
                <input id="phone" type="tel" required className="field" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
              </div>
              <div>
                <label className="label" htmlFor="email">Email</label>
                <input id="email" type="email" required className="field" value={form.email} onChange={(e) => update("email", e.target.value)} />
              </div>
              {type === "delivery" && (
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="address">Delivery address</label>
                  <input id="address" required className="field" placeholder="Street, apartment, city, ZIP" value={form.address} onChange={(e) => update("address", e.target.value)} />
                </div>
              )}
              <div>
                <label className="label" htmlFor="time">{type === "pickup" ? "Pickup time" : "Delivery time"}</label>
                <select id="time" className="field" value={form.time} onChange={(e) => update("time", e.target.value)}>
                  <option value="ASAP">As soon as possible</option>
                  {SITE.timeSlots.map((t) => (
                    <option key={t} value={`Today ${t}`}>Today {t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="notes">Notes (optional)</label>
                <input id="notes" className="field" placeholder="Allergies, steak temperature…" value={form.notes} onChange={(e) => update("notes", e.target.value)} />
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow mb-4">3 · Payment</p>
            <div className="rounded-2xl border border-brass/20 p-5 text-sm text-cream/70">
              Pay {type === "pickup" ? "at the counter when you pick up" : "the driver on delivery"} — card or cash accepted.
            </div>
          </div>
        </div>

        {/* ---------- Right: summary ---------- */}
        <aside className="lg:sticky lg:top-28 h-fit rounded-2xl bg-char border border-brass/20 p-6">
          <h2 className="font-display text-2xl mb-5">Order Summary</h2>
          <ul className="space-y-3 text-sm">
            {lines.map((line) => {
              const item = findItem(line.id);
              if (!item) return null;
              return (
                <li key={line.id} className="flex justify-between gap-4">
                  <span className="text-cream/80">{line.qty} × {item.name}</span>
                  <span>{money(item.price * line.qty)}</span>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-brass/15 mt-5 pt-5 space-y-2 text-sm">
            <Row label="Subtotal" value={money(subtotal)} />
            <Row label={`Tax (${(SITE.taxRate * 100).toFixed(3)}%)`} value={money(totals.tax)} />
            {type === "delivery" && <Row label="Delivery" value={totals.delivery === 0 ? "Free" : money(totals.delivery)} />}
            <div className="flex justify-between pt-3 text-lg font-display">
              <span>Total</span>
              <span className="text-brass">{money(totals.total)}</span>
            </div>
          </div>

          {error && <p className="mt-4 text-sm text-red-300 bg-red-900/30 rounded-lg px-3 py-2">{error}</p>}

          <button type="submit" disabled={sending} className="btn-primary w-full mt-6">
            {sending ? "Placing order…" : "Place Order"}
          </button>
        </aside>
      </form>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-cream/60">{label}</span>
      <span>{value}</span>
    </div>
  );
}
