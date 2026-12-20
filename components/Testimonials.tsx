"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import Reveal from "./ui/Reveal";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const go = useCallback((dir: number) => setI((x) => (x + dir + n) % n), [n]);

  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => go(1), 7000);
    return () => window.clearInterval(t);
  }, [paused, go]);

  const t = testimonials[i];

  return (
    <section aria-labelledby="testimonials-title" className="section bg-sand">
      <div className="container-lux">
        <Reveal
          className="mx-auto max-w-3xl text-center"
        >
          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
            <p className="eyebrow">Guest Stories</p>
            <h2 id="testimonials-title" className="sr-only">Guest testimonials</h2>
            <div className="mt-8 font-serif text-7xl leading-none text-gold" aria-hidden>&ldquo;</div>

            <div aria-live="polite" className="min-h-[17rem] sm:min-h-[15rem]">
              <figure key={i} className="animate-rise">
                <div className="flex justify-center gap-1" aria-label={`Rated ${t.rating} out of 5`} role="img">
                  {Array.from({ length: 5 }, (_, k) => (
                    <Star key={k} size={15} strokeWidth={1} className={k < t.rating ? "fill-gold text-gold" : "text-charcoal/25"} aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-6 font-serif text-2xl font-light italic leading-snug text-charcoal sm:text-[2rem]">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8">
                  <span className="block text-sm font-medium tracking-wide text-charcoal">{t.name}</span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.18em] text-charcoal/55">
                    {t.origin} · {t.stay}
                  </span>
                </figcaption>
              </figure>
            </div>

            <div className="mt-10 flex items-center justify-center gap-6">
              <button onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/20 transition hover:border-charcoal hover:bg-charcoal hover:text-alabaster">
                <ChevronLeft size={18} strokeWidth={1.4} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, k) => (
                  <button
                    key={k}
                    onClick={() => setI(k)}
                    aria-label={`Show testimonial ${k + 1}`}
                    aria-current={k === i}
                    className="grid h-6 w-6 place-items-center"
                  >
                    <span className={`block h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-6 bg-olive" : "w-1.5 bg-charcoal/25"}`} />
                  </button>
                ))}
              </div>
              <button onClick={() => go(1)} aria-label="Next testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/20 transition hover:border-charcoal hover:bg-charcoal hover:text-alabaster">
                <ChevronRight size={18} strokeWidth={1.4} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
