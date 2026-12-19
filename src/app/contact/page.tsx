"use client";

// CONTACT — message form + Google map + address/hours

import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { SITE } from "@/data/site";

const EMPTY = { name: "", email: "", subject: "General", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  function update(field: keyof typeof EMPTY, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("sent");
      setForm(EMPTY);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("idle");
    }
  }

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=15&output=embed`;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Find Us"
        text="Questions, private events or feedback — we read every message."
        background="/images/interior.jpg"
        photos={["/images/menu/brisket.jpg", "/images/menu/salmon.jpg", "/images/menu/milkshake.jpg"]}
        chips={["SoHo, New York", "Reply within 1 day"]}
      />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid gap-12 lg:grid-cols-2">
        {/* Form */}
        <div>
          {status === "sent" ? (
            <div className="rounded-2xl border border-brass/30 bg-char p-10 text-center">
              <Send className="w-10 h-10 text-brass mx-auto" />
              <h2 className="font-display text-3xl mt-4">Message sent</h2>
              <p className="text-cream/70 mt-2">Thank you — we usually reply within one business day.</p>
              <button type="button" onClick={() => setStatus("idle")} className="btn-outline mt-6">Send Another</button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="c-name">Name</label>
                <input id="c-name" required className="field" value={form.name} onChange={(e) => update("name", e.target.value)} />
              </div>
              <div>
                <label className="label" htmlFor="c-email">Email</label>
                <input id="c-email" type="email" required className="field" value={form.email} onChange={(e) => update("email", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="c-subject">Subject</label>
                <select id="c-subject" className="field" value={form.subject} onChange={(e) => update("subject", e.target.value)}>
                  <option>General</option>
                  <option>Private events</option>
                  <option>Catering</option>
                  <option>Feedback</option>
                  <option>Careers</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="c-message">Message</label>
                <textarea id="c-message" required rows={6} className="field" value={form.message} onChange={(e) => update("message", e.target.value)} />
              </div>
              {error && <p className="sm:col-span-2 text-sm text-red-300 bg-red-900/30 rounded-lg px-3 py-2">{error}</p>}
              <div className="sm:col-span-2">
                <button type="submit" disabled={status === "sending"} className="btn-primary">
                  {status === "sending" ? "Sending…" : "Send Message"}
                </button>
              </div>
            </form>
          )}

          <div className="grid gap-4 sm:grid-cols-3 mt-12 text-sm">
            <InfoBox icon={MapPin} title="Address" text={SITE.address} />
            <InfoBox icon={Phone} title="Phone" text={SITE.phone} href={`tel:${SITE.phone}`} />
            <InfoBox icon={Mail} title="Email" text={SITE.email} href={`mailto:${SITE.email}`} />
          </div>
        </div>

        {/* Map */}
        <div className="rounded-2xl overflow-hidden border border-brass/20 min-h-[420px] bg-char">
          <iframe
            title="Map to the restaurant"
            src={mapSrc}
            className="w-full h-full min-h-[420px] grayscale-[40%] contrast-110"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}

function InfoBox({ icon: Icon, title, text, href }: { icon: typeof MapPin; title: string; text: string; href?: string }) {
  return (
    <div className="rounded-2xl bg-char border border-brass/15 p-5">
      <Icon className="w-5 h-5 text-brass" />
      <p className="label !mt-3 !mb-1">{title}</p>
      {href ? <a href={href} className="text-cream/85 break-words">{text}</a> : <p className="text-cream/85">{text}</p>}
    </div>
  );
}
