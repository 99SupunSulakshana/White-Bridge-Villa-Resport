"use client";

import { useRef } from "react";
import Image from "next/image";
import { BedDouble, Check, Eye, Maximize2, Users, X } from "lucide-react";
import type { Suite } from "@/lib/data";
import { useModal } from "@/lib/useModal";
import { useBooking } from "./BookingContext";

type Props = { suite: Suite | null; onClose: () => void };

export default function SuiteDrawer({ suite, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { openBooking } = useBooking();
  useModal(!!suite, onClose, ref);

  if (!suite) return null;

  const facts = [
    { icon: Maximize2, label: "Size", value: `${suite.size.toLocaleString()} sq ft` },
    { icon: Users, label: "Guests", value: `Up to ${suite.guests}` },
    { icon: BedDouble, label: "Bedding", value: suite.bed },
    { icon: Eye, label: "View", value: suite.view },
  ];

  return (
    <div className="fixed inset-0 z-[65]">
      <div className="absolute inset-0 animate-fadeIn bg-charcoal/55 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <aside
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="suite-title"
        tabIndex={-1}
        className="absolute inset-y-0 right-0 flex w-full max-w-xl animate-slideInRight flex-col bg-alabaster shadow-2xl outline-none"
      >
        <div className="flex-1 overflow-y-auto">
          <div className="relative aspect-[16/11] w-full">
            <Image src={suite.image} alt={suite.name} fill sizes="(min-width: 640px) 576px, 100vw" className="object-cover" />
            <button
              onClick={onClose}
              aria-label="Close suite details"
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-alabaster/90 text-charcoal backdrop-blur transition hover:bg-alabaster"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          <div className="px-6 py-8 sm:px-10">
            <p className="eyebrow">{suite.tagline}</p>
            <h2 id="suite-title" className="mt-3 text-3xl sm:text-4xl">{suite.name}</h2>
            <p className="mt-5 leading-[1.8] text-charcoal/75">{suite.description}</p>

            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-charcoal/10 bg-charcoal/10">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-alabaster p-4">
                  <dt className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-charcoal/55">
                    <Icon size={13} strokeWidth={1.5} /> {label}
                  </dt>
                  <dd className="mt-1.5 text-sm text-charcoal">{value}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-10 font-sans text-[0.7rem] font-medium uppercase tracking-luxe text-charcoal/60">In-suite amenities</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {suite.amenities.map((a) => (
                <li key={a} className="flex items-start gap-3 text-sm text-charcoal/80">
                  <Check size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-olive" /> {a}
                </li>
              ))}
            </ul>

            <div className="relative mt-10 aspect-[16/10] overflow-hidden">
              <Image src={suite.gallery[0]} alt={`${suite.name} interior detail`} fill sizes="(min-width: 640px) 496px, 100vw" className="object-cover" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-charcoal/10 bg-alabaster px-6 py-4 sm:px-10">
          <p className="text-sm text-charcoal/60">
            From <span className="font-serif text-2xl text-charcoal">${suite.rate.toLocaleString()}</span> / night
          </p>
          <button
            onClick={() => {
              onClose();
              openBooking({ suite: suite.id, guests: String(Math.min(2, suite.guests)) });
            }}
            className="btn-primary px-6"
          >
            Reserve
          </button>
        </div>
      </aside>
    </div>
  );
}
