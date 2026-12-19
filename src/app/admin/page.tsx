"use client";

// =====================================================================
// ADMIN PANEL — /admin
// Log in with the ADMIN_PASSWORD, then see and manage orders,
// reservations and contact messages. Refreshes every 30 seconds.
// =====================================================================

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { RefreshCw, LogOut, ShoppingBag, CalendarDays, Mail, DollarSign } from "lucide-react";
import type { Order, Reservation, Message } from "@/lib/db";
import { money } from "@/data/site";

type Data = { orders: Order[]; reservations: Reservation[]; messages: Message[]; storage: string };
type Tab = "orders" | "reservations" | "messages";

const ORDER_STATUSES = ["new", "preparing", "ready", "completed", "cancelled"];
const BOOKING_STATUSES = ["pending", "confirmed", "cancelled"];

const BADGE: Record<string, string> = {
  new: "bg-amber-500/20 text-amber-300",
  preparing: "bg-sky-500/20 text-sky-300",
  ready: "bg-emerald-500/20 text-emerald-300",
  completed: "bg-white/10 text-cream/60",
  cancelled: "bg-red-500/20 text-red-300",
  pending: "bg-amber-500/20 text-amber-300",
  confirmed: "bg-emerald-500/20 text-emerald-300",
};

function when(iso: string) {
  return new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

export default function AdminPage() {
  const [data, setData] = useState<Data | null>(null);
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>("orders");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/data", { cache: "no-store" });
    if (res.status === 401) {
      setLoggedIn(false);
    } else {
      setData(await res.json());
      setLoggedIn(true);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, 30000);
    return () => clearInterval(timer);
  }, [load]);

  async function setStatus(type: "order" | "reservation" | "message", id: string, status?: string) {
    await fetch("/api/admin/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, id, status }),
    });
    load();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setLoggedIn(false);
    setData(null);
  }

  if (loggedIn === null) return <div className="min-h-screen flex items-center justify-center text-cream/50">Loading…</div>;
  if (!loggedIn) return <Login onDone={load} />;
  if (!data) return null;

  // ---- Quick numbers for the top cards ----
  const today = new Date().toDateString();
  const todaysOrders = data.orders.filter((o) => new Date(o.createdAt).toDateString() === today && o.status !== "cancelled");
  const revenue = todaysOrders.reduce((sum, o) => sum + o.total, 0);
  const pendingBookings = data.reservations.filter((r) => r.status === "pending").length;
  const unread = data.messages.filter((m) => !m.read).length;

  return (
    <div className="min-h-screen bg-ink">
      {/* Top bar */}
      <header className="border-b border-brass/15 bg-char">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="font-display text-xl">Holloway <span className="text-brass text-sm">Admin</span></Link>
          <div className="flex items-center gap-2">
            <button type="button" onClick={load} className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center" aria-label="Refresh">
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
            <button type="button" onClick={logout} className="flex items-center gap-2 text-xs uppercase tracking-widest px-3 py-2 rounded-full hover:bg-white/10">
              <LogOut className="w-4 h-4" /> Log out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-8 space-y-8">
        {data.storage === "temporary" && (
          <p className="rounded-xl border border-amber-400/40 bg-amber-900/20 p-4 text-sm text-amber-200">
            No database is connected, so data on Vercel can disappear. Connect Upstash Redis in Vercel → Storage (see the setup guide).
          </p>
        )}

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Stat icon={ShoppingBag} label="Orders today" value={String(todaysOrders.length)} />
          <Stat icon={DollarSign} label="Sales today" value={money(revenue)} />
          <Stat icon={CalendarDays} label="Bookings to confirm" value={String(pendingBookings)} />
          <Stat icon={Mail} label="Unread messages" value={String(unread)} />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto">
          {(["orders", "reservations", "messages"] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-full px-5 py-2 text-[11px] uppercase tracking-[0.2em] whitespace-nowrap ${tab === t ? "bg-brass text-ink font-semibold" : "border border-brass/25"}`}
            >
              {t} ({data[t].length})
            </button>
          ))}
        </div>

        {/* ---------- Orders ---------- */}
        {tab === "orders" && (
          <div className="grid gap-4">
            {data.orders.length === 0 && <Empty text="No orders yet." />}
            {data.orders.map((o) => (
              <div key={o.id} className="rounded-2xl bg-char border border-brass/15 p-5 grid gap-4 md:grid-cols-[1fr_auto]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-display text-xl">{o.id}</p>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-widest ${BADGE[o.status]}`}>{o.status}</span>
                    <span className="text-xs text-cream/50">{when(o.createdAt)} · {o.type} · {o.time}</span>
                  </div>
                  <p className="text-sm mt-2">{o.customer.name} · <a href={`tel:${o.customer.phone}`} className="text-brass">{o.customer.phone}</a> · {o.customer.email}</p>
                  {o.customer.address && <p className="text-sm text-cream/60">📍 {o.customer.address}</p>}
                  <p className="text-sm text-cream/75 mt-2">{o.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}</p>
                  {o.notes && <p className="text-sm text-amber-200/80 mt-1">Note: {o.notes}</p>}
                </div>
                <div className="flex md:flex-col items-center md:items-end justify-between gap-3">
                  <p className="font-display text-2xl text-brass">{money(o.total)}</p>
                  <select value={o.status} onChange={(e) => setStatus("order", o.id, e.target.value)} className="field !w-auto !py-2 text-xs uppercase">
                    {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ---------- Reservations ---------- */}
        {tab === "reservations" && (
          <div className="grid gap-4">
            {data.reservations.length === 0 && <Empty text="No reservations yet." />}
            {data.reservations.map((r) => (
              <div key={r.id} className="rounded-2xl bg-char border border-brass/15 p-5 grid gap-4 md:grid-cols-[1fr_auto]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-display text-xl">{r.date} · {r.time}</p>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-widest ${BADGE[r.status]}`}>{r.status}</span>
                    <span className="text-xs text-cream/50">{r.id}</span>
                  </div>
                  <p className="text-sm mt-2">{r.name} · {r.guests} guests{r.occasion ? ` · ${r.occasion}` : ""}</p>
                  <p className="text-sm text-cream/60"><a href={`tel:${r.phone}`} className="text-brass">{r.phone}</a> · {r.email}</p>
                  {r.notes && <p className="text-sm text-amber-200/80 mt-1">Note: {r.notes}</p>}
                </div>
                <div className="flex items-center gap-2">
                  {r.status !== "confirmed" && (
                    <button type="button" onClick={() => setStatus("reservation", r.id, "confirmed")} className="rounded-full bg-emerald-600/80 hover:bg-emerald-600 px-4 py-2 text-xs uppercase tracking-widest">Confirm</button>
                  )}
                  {r.status !== "cancelled" && (
                    <button type="button" onClick={() => setStatus("reservation", r.id, "cancelled")} className="rounded-full border border-red-400/50 text-red-300 px-4 py-2 text-xs uppercase tracking-widest">Cancel</button>
                  )}
                  {r.status === "cancelled" && (
                    <select value={r.status} onChange={(e) => setStatus("reservation", r.id, e.target.value)} className="field !w-auto !py-2 text-xs uppercase">
                      {BOOKING_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ---------- Messages ---------- */}
        {tab === "messages" && (
          <div className="grid gap-4">
            {data.messages.length === 0 && <Empty text="No messages yet." />}
            {data.messages.map((m) => (
              <div key={m.id} className={`rounded-2xl border p-5 ${m.read ? "bg-char border-brass/10" : "bg-char border-brass/40"}`}>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-display text-lg">{m.subject}</p>
                  {!m.read && <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-widest bg-brass text-ink">New</span>}
                  <span className="text-xs text-cream/50">{when(m.createdAt)}</span>
                </div>
                <p className="text-sm mt-1">{m.name} · <a href={`mailto:${m.email}`} className="text-brass">{m.email}</a></p>
                <p className="text-sm text-cream/75 mt-3 whitespace-pre-line">{m.message}</p>
                {!m.read && (
                  <button type="button" onClick={() => setStatus("message", m.id)} className="mt-4 text-xs uppercase tracking-widest text-brass">
                    Mark as read
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-char border border-brass/15 p-5">
      <Icon className="w-5 h-5 text-brass" />
      <p className="font-display text-3xl mt-3">{value}</p>
      <p className="text-[11px] uppercase tracking-widest text-cream/50 mt-1">{label}</p>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="rounded-2xl border border-dashed border-brass/20 p-10 text-center text-cream/50">{text}</p>;
}

function Login({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) onDone();
    else setError("Wrong password.");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-5 bg-ink">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-char border border-brass/20 p-8">
        <p className="font-display text-3xl">Holloway</p>
        <p className="eyebrow mt-1 mb-8">Admin Panel</p>
        <label className="label" htmlFor="pw">Password</label>
        <input id="pw" type="password" required autoFocus className="field" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="text-sm text-red-300 mt-3">{error}</p>}
        <button type="submit" className="btn-primary w-full mt-6">Log in</button>
      </form>
    </div>
  );
}
