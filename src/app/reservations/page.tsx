"use client";

// RESERVATIONS — booking form; request is saved and shown in the admin panel

import { useState } from "react";
import { CalendarCheck2, Users, Clock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { SITE } from "@/data/site";

const EMPTY = { name: "", phone: "", email: "", date: "", time: "7:00 PM", guests: "2", occasion: "", notes: "" };

// Today's date in YYYY-MM-DD using the visitor's own clock
function todayString() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export default function ReservationsPage() {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [doneId, setDoneId] = useState("");

  function update(field: keyof typeof EMPTY, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSending(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setDoneId(data.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Reservations"
        title="Reserve a Table"
        text="Book online in under a minute. We confirm every reservation by phone or email."
        background="/images/interior.jpg"
        photos={["/images/menu/filet.jpg", "/images/menu/old-fashioned.jpg", "/images/menu/cheesecake.jpg"]}
        chips={["Open 7 days", "Leather booths", "Private dining"]}
      />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid gap-12 lg:grid-cols-[1fr_380px]">
        {doneId ? (
          <div className="rounded-2xl border border-brass/30 bg-char p-10 text-center">
            <CalendarCheck2 className="w-12 h-12 text-brass mx-auto" />
            <h2 className="font-display text-4xl mt-5">Request received</h2>
            <p className="text-cream/70 mt-3">
              Table for {form.guests} on {form.date} at {form.time}. Reference <span className="text-brass">{doneId}</span>.
            </p>
            <p className="text-cream/50 text-sm mt-2">We&apos;ll confirm by email at {form.email} shortly.</p>
            <button type="button" onClick={() => { setDoneId(""); setForm(EMPTY); }} className="btn-outline mt-8">
              Make Another Booking
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="date">Date</label>
              <input id="date" type="date" required min={todayString()} className="field" value={form.date} onChange={(e) => update("date", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="time">Time</label>
              <select id="time" className="field" value={form.time} onChange={(e) => update("time", e.target.value)}>
                {SITE.timeSlots.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="guests">Guests</label>
              <select id="guests" className="field" value={form.guests} onChange={(e) => update("guests", e.target.value)}>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="occasion">Occasion (optional)</label>
              <select id="occasion" className="field" value={form.occasion} onChange={(e) => update("occasion", e.target.value)}>
                <option value="">None</option>
                <option>Birthday</option>
                <option>Anniversary</option>
                <option>Business dinner</option>
                <option>Date night</option>
              </select>
            </div>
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
            <div className="sm:col-span-2">
              <label className="label" htmlFor="notes">Special requests (optional)</label>
              <textarea id="notes" rows={3} className="field" placeholder="High chair, window table, allergies…" value={form.notes} onChange={(e) => update("notes", e.target.value)} />
            </div>

            {error && <p className="sm:col-span-2 text-sm text-red-300 bg-red-900/30 rounded-lg px-3 py-2">{error}</p>}

            <div className="sm:col-span-2">
              <button type="submit" disabled={sending} className="btn-primary w-full sm:w-auto">
                {sending ? "Sending…" : "Request Reservation"}
              </button>
            </div>
          </form>
        )}

        {/* Info side */}
        <aside className="space-y-5">
          <div className="rounded-2xl bg-char border border-brass/20 p-6">
            <Clock className="w-5 h-5 text-brass" />
            <p className="font-display text-xl mt-3 mb-3">Opening Hours</p>
            {SITE.hours.map((h) => (
              <p key={h.days} className="text-sm text-cream/70 flex justify-between gap-4 py-1">
                <span>{h.days}</span>
                <span>{h.time}</span>
              </p>
            ))}
          </div>
          <div className="rounded-2xl bg-char border border-brass/20 p-6">
            <Users className="w-5 h-5 text-brass" />
            <p className="font-display text-xl mt-3">Large parties</p>
            <p className="text-sm text-cream/70 mt-2">
              For 12+ guests or private events, call us at <a className="text-brass" href={`tel:${SITE.phone}`}>{SITE.phone}</a>.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
