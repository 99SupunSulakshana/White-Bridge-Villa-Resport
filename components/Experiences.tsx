"use client";

import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { experiences } from "@/lib/data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import { useBooking } from "./BookingContext";

export default function Experiences() {
  const { openBooking } = useBooking();
  return (
    <section id="experiences" aria-labelledby="experiences-title" className="section bg-charcoal text-alabaster">
      <div className="container-lux">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-xl">
            <p className="text-[0.7rem] font-medium uppercase tracking-luxe text-gold">Curated Experiences</p>
            <div className="my-5 h-px w-12 bg-gold" aria-hidden />
            <h2 id="experiences-title" className="text-4xl leading-[1.1] sm:text-5xl lg:text-[3.5rem]">
              The island, <em className="italic text-gold">intimately</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="max-w-sm">
            <p className="leading-relaxed text-alabaster/70">
              Our concierge crafts journeys beyond the villa walls, private, unhurried and guided by people who call
              Sri Lanka home.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {experiences.map((x, i) => (
            <Reveal key={x.title} delay={i * 120}>
              <article className="group">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={x.image}
                    alt={x.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" aria-hidden />
                  <span className="absolute left-5 top-5 flex items-center gap-1.5 border border-alabaster/40 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.2em] backdrop-blur-sm">
                    <Clock size={11} strokeWidth={1.5} /> {x.duration}
                  </span>
                  <h3 className="absolute inset-x-5 bottom-5 text-3xl leading-tight">{x.title}</h3>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-alabaster/65">{x.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <button onClick={() => openBooking()} className="btn-gold">
            Arrange an Experience <ArrowRight size={14} strokeWidth={1.5} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
