"use client";

import { FormEvent, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { contact, suites } from "@/lib/data";
import { addDaysISO, todayISO, useModal } from "@/lib/useModal";
import type { BookingPrefill } from "./BookingContext";

type Props = { open: boolean; prefill: BookingPrefill; onClose: () => void };

export default function BookingModal({ open, prefill, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  useModal(open, onClose, panelRef);

  const [checkIn, setCheckIn] = useState(prefill.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(prefill.checkOut ?? "");
  const [waLink, setWaLink] = useState<string | null>(null);

  if (!open) return null;

  const today = todayISO();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const link = buildWhatsAppLink(new FormData(e.currentTarget));
    // Opened directly in the submit handler so browsers treat it as a user action, not a popup.
    window.open(link, "_blank", "noopener,noreferrer");
    setWaLink(link); // thank-you screen keeps a button in case the new tab was blocked
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
      <div className="absolute inset-0 animate-fadeIn bg-charcoal/60 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        tabIndex={-1}
        className="relative max-h-[92svh] w-full max-w-2xl animate-rise overflow-y-auto bg-alabaster shadow-2xl outline-none"
      >
        <button
          onClick={onClose}
          aria-label="Close booking inquiry"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full text-charcoal/60 transition hover:bg-sand hover:text-charcoal"
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        {waLink ? (
          <div className="px-6 py-16 text-center sm:px-14">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-charcoal">
              <MessageCircle size={24} strokeWidth={1.5} />
            </div>
            <h2 id="booking-title" className="mt-6 text-3xl sm:text-4xl">One last step</h2>
            <p className="mx-auto mt-4 max-w-sm leading-relaxed text-charcoal/70">
              We&rsquo;ve opened WhatsApp with your booking details ready. Just tap <strong>send</strong> and our
              team will reply personally to confirm availability.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-charcoal hover:bg-[#1fb857]">
                <MessageCircle size={16} strokeWidth={1.5} /> Open WhatsApp
              </a>
              <button onClick={onClose} className="link-underline text-xs uppercase tracking-[0.2em] text-charcoal/60">
                Return to the villa
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 pb-8 pt-10 sm:px-12 sm:pb-12 sm:pt-12">
            <p className="eyebrow">Reservations</p>
            <h2 id="booking-title" className="mt-3 text-3xl sm:text-4xl">Plan your stay</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
              Share your dates and wishes. We&rsquo;ll confirm availability and tailor every detail.
            </p>

            <div className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2">
              <label className="block">
                <span className="field-label">Full name</span>
                <input data-autofocus name="name" required autoComplete="name" className="field-input" placeholder="Your name" />
              </label>
              <label className="block">
                <span className="field-label">Email</span>
                <input name="email" type="email" required autoComplete="email" className="field-input" placeholder="you@example.com" />
              </label>
              <label className="block">
                <span className="field-label">Check-in</span>
                <input
                  name="checkIn"
                  type="date"
                  required
                  min={today}
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    if (checkOut && checkOut <= e.target.value) setCheckOut(addDaysISO(e.target.value, 1));
                  }}
                  className="field-input"
                />
              </label>
              <label className="block">
                <span className="field-label">Check-out</span>
                <input
                  name="checkOut"
                  type="date"
                  required
                  min={checkIn ? addDaysISO(checkIn, 1) : today}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="field-input"
                />
              </label>
              <label className="block">
                <span className="field-label">Guests</span>
                <select name="guests" defaultValue={prefill.guests ?? "2"} className="field-input">
                  {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="field-label">Suite</span>
                <select name="suite" defaultValue={prefill.suite ?? ""} className="field-input">
                  <option value="">No preference</option>
                  {suites.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="field-label">Phone / WhatsApp (optional)</span>
                <input name="phone" type="tel" autoComplete="tel" className="field-input" placeholder="+1 555 000 0000" />
              </label>
              <label className="block sm:col-span-2">
                <span className="field-label">Special requests</span>
                <textarea name="message" rows={3} className="field-input resize-none" placeholder="Celebrations, dietary needs, airport pickup…" />
              </label>
            </div>

            <div className="mt-10 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-charcoal/55">Opens WhatsApp with your details. No payment required.</p>
              <button type="submit" className="btn-primary">
                <MessageCircle size={16} strokeWidth={1.5} /> Send via WhatsApp
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const formatDate = (iso: string) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" })
    : "-";

const nightsBetween = (a: string, b: string) =>
  a && b ? Math.round((new Date(`${b}T00:00:00`).getTime() - new Date(`${a}T00:00:00`).getTime()) / 86_400_000) : 0;

/** Turns the booking form into a pre-written WhatsApp message to the villa. */
function buildWhatsAppLink(data: FormData) {
  const get = (k: string) => String(data.get(k) ?? "").trim();
  const checkIn = get("checkIn");
  const checkOut = get("checkOut");
  const nights = nightsBetween(checkIn, checkOut);
  const suite = suites.find((s) => s.id === get("suite"))?.name ?? "No preference";
  const guests = get("guests");

  const phone = get("phone");
  const message = get("message");
  const lines = [
    `Hello ${contact.name}, I'd like to enquire about a stay.`,
    "",
    `*Name:* ${get("name")}`,
    `*Email:* ${get("email")}`,
    ...(phone ? [`*Phone:* ${phone}`] : []),
    `*Check-in:* ${formatDate(checkIn)}`,
    `*Check-out:* ${formatDate(checkOut)}${nights > 0 ? ` (${nights} night${nights === 1 ? "" : "s"})` : ""}`,
    `*Guests:* ${guests}`,
    `*Suite:* ${suite}`,
    ...(message ? ["", `*Special requests:* ${message}`] : []),
  ];

  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
