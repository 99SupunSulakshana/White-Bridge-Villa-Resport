"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { CalendarDays, ChevronDown, Users } from "lucide-react";
import { addDaysISO, todayISO } from "@/lib/useModal";
import { useBooking } from "./BookingContext";

export default function Hero() {
  const { openBooking } = useBooking();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const today = todayISO();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    openBooking({ checkIn, checkOut, guests });
  };

  return (
    <section id="top" aria-label="Welcome" className="relative flex min-h-[680px] flex-col overflow-hidden bg-charcoal text-alabaster h-[100svh]">
      {/* Edge-to-edge; crop anchored near the top to favour the pool and buildings */}
      <div className="absolute inset-0 animate-fadeIn">
        <Image
          src="/gallery/pool-towel.jpg"
          alt="The pool and gardens at White Bridge Villa and Resort"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_20%]"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/45 via-charcoal/20 to-charcoal/70" aria-hidden />

      <div className="container-lux relative flex flex-1 flex-col items-center justify-center pt-24 text-center">
        <p className="animate-rise text-[0.7rem] uppercase tracking-luxe text-alabaster/85" style={{ animationDelay: "200ms" }}>
          A private riverside sanctuary · Sri Lanka
        </p>
        <h1
          className="mt-6 max-w-4xl animate-rise text-[2.75rem] font-light leading-[1.05] sm:text-6xl lg:text-[5.5rem]"
          style={{ animationDelay: "350ms" }}
        >
          Where the river <em className="font-light italic text-gold">slows</em> time
        </h1>
        <p className="mt-6 max-w-xl animate-rise text-base text-alabaster/85 sm:text-lg" style={{ animationDelay: "500ms" }}>
          Four private suites on the Bentota River, held in quiet, unhurried care.
        </p>
      </div>

      <div className="container-lux relative pb-8 sm:pb-12">
        <form
          onSubmit={submit}
          aria-label="Check availability"
          className="mx-auto grid max-w-4xl animate-rise grid-cols-2 gap-px overflow-hidden bg-charcoal/10 text-charcoal shadow-2xl lg:grid-cols-[1fr_1fr_0.8fr_auto]"
          style={{ animationDelay: "700ms" }}
        >
          <label className="flex flex-col bg-alabaster/95 px-5 py-4 backdrop-blur sm:px-6">
            <span className="field-label flex items-center gap-2"><CalendarDays size={13} strokeWidth={1.5} /> Check-in</span>
            <input
              type="date"
              required
              min={today}
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                if (checkOut && checkOut <= e.target.value) setCheckOut(addDaysISO(e.target.value, 1));
              }}
              className="mt-1 w-full bg-transparent text-sm focus:outline-none"
            />
          </label>
          <label className="flex flex-col bg-alabaster/95 px-5 py-4 backdrop-blur sm:px-6">
            <span className="field-label flex items-center gap-2"><CalendarDays size={13} strokeWidth={1.5} /> Check-out</span>
            <input
              type="date"
              required
              min={checkIn ? addDaysISO(checkIn, 1) : today}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="mt-1 w-full bg-transparent text-sm focus:outline-none"
            />
          </label>
          <label className="flex flex-col bg-alabaster/95 px-5 py-4 backdrop-blur sm:px-6">
            <span className="field-label flex items-center gap-2"><Users size={13} strokeWidth={1.5} /> Guests</span>
            <select value={guests} onChange={(e) => setGuests(e.target.value)} className="mt-1 w-full bg-transparent text-sm focus:outline-none">
              {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn-primary h-full px-8 py-4">
            Check Availability
          </button>
        </form>
        <a
          href="#villa"
          aria-label="Scroll to discover the villa"
          className="mx-auto mt-6 hidden w-fit animate-bounce text-alabaster/70 transition hover:text-alabaster sm:block"
        >
          <ChevronDown size={22} strokeWidth={1.2} />
        </a>
      </div>
    </section>
  );
}
