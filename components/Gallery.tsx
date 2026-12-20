"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { gallery, galleryCategories } from "@/lib/data";
import { useModal } from "@/lib/useModal";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

type Filter = (typeof galleryCategories)[number];

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [index, setIndex] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);

  const items = useMemo(() => (filter === "All" ? gallery : gallery.filter((g) => g.category === filter)), [filter]);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length]
  );
  useModal(index !== null, close, lightboxRef);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  // Basic swipe support for the lightbox on touch devices.
  const touchX = useRef<number | null>(null);

  const current = index !== null ? items[index] : null;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section">
      <div className="container-lux">
        <SectionHeading id="gallery-title" eyebrow="Gallery" title="Moments at White Bridge" />

        <Reveal delay={100}>
          <div role="tablist" aria-label="Filter gallery" className="mt-12 flex flex-wrap justify-center gap-x-2 gap-y-3">
            {galleryCategories.map((c) => {
              const selected = filter === c;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(c)}
                  className={`px-5 py-2.5 text-[0.68rem] uppercase tracking-[0.2em] transition-all duration-300 ${
                    selected ? "bg-charcoal text-alabaster" : "text-charcoal/60 hover:text-charcoal"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div key={filter} className="mt-12 animate-fadeIn columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {items.map((g, i) => (
            <button
              key={g.src}
              onClick={() => setIndex(i)}
              className="group relative block w-full break-inside-avoid overflow-hidden"
              aria-label={`Open image: ${g.alt}`}
            >
              <Image
                src={g.src}
                alt={g.alt}
                width={g.w}
                height={g.h}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-[1.4s] ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-charcoal/60 to-transparent p-5 text-left text-alabaster opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span>
                  <span className="block text-[0.6rem] uppercase tracking-[0.2em] text-gold">{g.category}</span>
                  <span className="mt-1 block font-serif text-lg">{g.alt}</span>
                </span>
                <Expand size={18} strokeWidth={1.5} aria-hidden />
              </span>
            </button>
          ))}
        </div>
      </div>

      {current && index !== null && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          tabIndex={-1}
          className="fixed inset-0 z-[80] flex animate-fadeIn flex-col bg-charcoal/[0.97] text-alabaster outline-none"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-4 py-4 sm:px-8">
            <p className="text-xs tracking-[0.2em] text-alabaster/60" aria-live="polite">
              {index + 1} / {items.length}
            </p>
            <button onClick={close} aria-label="Close image viewer" data-autofocus className="grid h-11 w-11 place-items-center rounded-full transition hover:bg-alabaster/10">
              <X size={22} strokeWidth={1.4} />
            </button>
          </div>

          <div className="relative flex-1" onClick={close}>
            <Image
              key={current.src}
              src={current.src.replace(/w=\d+/, "w=2000")}
              alt={current.alt}
              fill
              sizes="100vw"
              className="animate-fadeIn object-contain px-4 sm:px-20"
              onClick={(e) => e.stopPropagation()}
            />
            {items.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); step(-1); }}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-charcoal/40 transition hover:bg-alabaster/10 sm:left-6"
                >
                  <ChevronLeft size={26} strokeWidth={1.2} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); step(1); }}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-charcoal/40 transition hover:bg-alabaster/10 sm:right-6"
                >
                  <ChevronRight size={26} strokeWidth={1.2} />
                </button>
              </>
            )}
          </div>

          <div className="px-4 py-6 text-center sm:px-8">
            <p className="text-[0.6rem] uppercase tracking-[0.2em] text-gold">{current.category}</p>
            <p className="mt-1 font-serif text-xl">{current.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
}
