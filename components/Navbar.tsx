"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { contact, navLinks } from "@/lib/data";
import { useModal } from "@/lib/useModal";
import { useBooking } from "./BookingContext";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="group flex flex-col leading-none" aria-label="White Bridge Villa and Resort, back to top">
      <span className={`font-serif text-xl tracking-[0.14em] sm:text-2xl transition-colors ${light ? "text-alabaster" : "text-charcoal"}`}>
        WHITE BRIDGE
      </span>
      <span className={`mt-1 text-[0.55rem] uppercase tracking-luxe transition-colors ${light ? "text-alabaster/75" : "text-charcoal/55"}`}>
        Villa &amp; Resort · Sri Lanka
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const { openBooking } = useBooking();
  useModal(menuOpen, () => setMenuOpen(false), panelRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const light = !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-charcoal/10 bg-alabaster/95 py-3 shadow-[0_1px_20px_rgba(28,28,26,0.04)] backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-charcoal/40 to-transparent py-5"
        }`}
      >
        <nav className="container-lux flex items-center justify-between" aria-label="Primary">
          <Logo light={light} />

          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`link-underline text-[0.72rem] uppercase tracking-[0.2em] transition-colors ${
                    light ? "text-alabaster/90 hover:text-alabaster" : "text-charcoal/75 hover:text-charcoal"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button
              onClick={() => openBooking()}
              className={`btn hidden px-6 py-3 sm:inline-flex ${
                light ? "border border-alabaster/70 text-alabaster hover:bg-alabaster hover:text-charcoal" : "bg-olive text-alabaster hover:bg-olive-dark"
              }`}
            >
              Book Now
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={`grid h-11 w-11 place-items-center lg:hidden ${light ? "text-alabaster" : "text-charcoal"}`}
            >
              <Menu size={24} strokeWidth={1.4} />
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 animate-fadeIn bg-charcoal/50 backdrop-blur-sm" onClick={() => setMenuOpen(false)} aria-hidden />
          <div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            tabIndex={-1}
            className="absolute inset-y-0 right-0 flex w-[86%] max-w-sm animate-slideInRight flex-col bg-alabaster px-8 pb-10 pt-6 outline-none"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu" className="-mr-2 grid h-11 w-11 place-items-center text-charcoal">
                <X size={24} strokeWidth={1.4} />
              </button>
            </div>
            <ul className="mt-14 space-y-6">
              {navLinks.map((l, i) => (
                <li key={l.href} className="animate-rise" style={{ animationDelay: `${120 + i * 60}ms` }}>
                  <a href={l.href} onClick={() => setMenuOpen(false)} className="font-serif text-3xl text-charcoal transition hover:text-olive">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto space-y-5">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  openBooking();
                }}
                className="btn-primary w-full"
              >
                Book Now
              </button>
              <div className="space-y-1 text-sm text-charcoal/65">
                <a href={contact.phoneHref} className="block hover:text-charcoal">{contact.phone}</a>
                <a href={`mailto:${contact.email}`} className="block hover:text-charcoal">{contact.email}</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
