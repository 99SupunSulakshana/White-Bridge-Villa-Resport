import Image from "next/image";
import { img } from "@/lib/data";
import Reveal from "./ui/Reveal";

const stats = [
  { value: "4", label: "Private suites" },
  { value: "10min", label: "To the beach" },
  { value: "1:3", label: "Guest to staff" },
];

export default function Story() {
  return (
    <section id="villa" aria-labelledby="story-title" className="section overflow-hidden">
      <div className="container-lux grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 lg:pr-8">
          <Reveal>
            <p className="eyebrow">The Villa</p>
            <div className="my-5 h-px w-12 bg-gold" aria-hidden />
            <h2 id="story-title" className="text-4xl leading-[1.1] sm:text-5xl lg:text-[3.5rem]">
              Shaped by stone, <br className="hidden sm:block" />
              <em className="italic text-olive">softened</em> by the sea
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 space-y-5 text-base leading-[1.85] text-charcoal/75 sm:text-[1.05rem]">
              <p>
                White Bridge rests on the banks of the Bentota River in Kaluwamodara, where the water winds through mangroves toward the open ocean. Its pavilions
                were built by local craftsmen from reclaimed teak, coral stone and clay tile, arranged so
                that every room opens to the wind and the slow green line of the river.
              </p>
              <p>
                Days here follow the light: sunrise yoga beside the pool, slow lunches under frangipani, salt-warm
                evenings watching fishing boats return. Our hosts know when to appear and, just as gracefully, when to
                leave you to the quiet.
              </p>
            </div>
          </Reveal>
          <Reveal delay={220}>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-charcoal/10 pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-4xl text-charcoal sm:text-5xl">{s.value}</dd>
                  <dd className="mt-2 text-[0.65rem] uppercase tracking-[0.2em] text-charcoal/55">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6">
          <Reveal delay={150} className="relative ml-auto w-[82%] sm:w-[70%] lg:w-[78%]">
            <div className="absolute -right-4 -top-4 h-full w-full border border-gold/60 sm:-right-6 sm:-top-6" aria-hidden />
            <div className="group relative aspect-[3/4] overflow-hidden">
              <Image
                src={img("photo-1540541338287-41700207dee6", 1200)}
                alt="Thatched villa pavilions among palms and a reflecting pool"
                fill
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
          <Reveal delay={350} className="absolute -bottom-10 left-0 w-[46%] sm:w-[40%] lg:-left-6">
            <div className="relative aspect-square overflow-hidden border-[6px] border-alabaster shadow-xl sm:border-8">
              <Image
                src={img("photo-1544161515-4ab6ce6db874", 800)}
                alt="Spa treatment with natural oils and frangipani"
                fill
                sizes="(min-width: 1024px) 20vw, 45vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
