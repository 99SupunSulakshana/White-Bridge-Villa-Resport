"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Maximize2, Users } from "lucide-react";
import { Suite, suites } from "@/lib/data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import SuiteDrawer from "./SuiteDrawer";

export default function Suites() {
  const [active, setActive] = useState<Suite | null>(null);

  return (
    <section id="suites" aria-labelledby="suites-title" className="section bg-sand">
      <div className="container-lux">
        <SectionHeading
          id="suites-title"
          eyebrow="Accommodations"
          title="Suites & Villas"
          intro="Each residence is its own private world, with a pool, a view and a team devoted to the rhythm of your days."
        />

        <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
          {suites.map((s, i) => (
            <Reveal key={s.id} delay={i * 100}>
              <article className="group flex h-full flex-col">
                <button
                  onClick={() => setActive(s)}
                  className="relative block aspect-[4/5] w-full overflow-hidden text-left"
                  aria-label={`View details for ${s.name}`}
                >
                  <Image
                    src={s.image}
                    alt={s.name}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 bg-alabaster/90 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-charcoal backdrop-blur">
                    {s.view}
                  </span>
                </button>

                <div className="flex flex-1 flex-col pt-6">
                  <h3 className="text-2xl leading-tight">{s.name}</h3>
                  <div className="mt-3 flex items-center gap-5 text-xs text-charcoal/60">
                    <span className="flex items-center gap-1.5"><Maximize2 size={13} strokeWidth={1.5} /> {s.size.toLocaleString()} sq ft</span>
                    <span className="flex items-center gap-1.5"><Users size={13} strokeWidth={1.5} /> Up to {s.guests}</span>
                  </div>
                  <ul className="mb-6 mt-4 flex flex-wrap gap-2">
                    {s.highlights.map((h) => (
                      <li key={h} className="border border-charcoal/15 px-2.5 py-1 text-[0.68rem] text-charcoal/70">{h}</li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-end justify-between border-t border-charcoal/10 pt-5">
                    <p className="text-xs text-charcoal/55">
                      From<br />
                      <span className="font-serif text-2xl text-charcoal">${s.rate.toLocaleString()}</span>
                      <span className="text-charcoal/55"> / night</span>
                    </p>
                    <button
                      onClick={() => setActive(s)}
                      className="link-underline flex items-center gap-1 pb-1 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-olive"
                    >
                      View Details <ArrowUpRight size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <SuiteDrawer suite={active} onClose={() => setActive(null)} />
    </section>
  );
}
