import { ChefHat, Flower2, Plane, UtensilsCrossed, Waves, Wifi, type LucideIcon } from "lucide-react";
import { amenities } from "@/lib/data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const icons: Record<(typeof amenities)[number]["icon"], LucideIcon> = {
  Waves, ChefHat, Flower2, Wifi, Plane, UtensilsCrossed,
};

export default function Amenities() {
  return (
    <section aria-labelledby="amenities-title" className="section">
      <div className="container-lux">
        <SectionHeading
          id="amenities-title"
          eyebrow="Signature Comforts"
          title="Everything, quietly considered"
          intro="The thoughtful essentials and indulgences that make White Bridge feel effortless from the moment you arrive."
        />
        <ul className="mt-16 grid grid-cols-1 border-l border-t border-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((a, i) => {
            const Icon = icons[a.icon];
            return (
              <li key={a.title} className="border-b border-r border-charcoal/10">
                <Reveal delay={i * 80} className="group h-full px-8 py-12 transition-colors duration-500 hover:bg-sand sm:px-10">
                  <Icon size={34} strokeWidth={1} className="text-olive transition-transform duration-500 group-hover:-translate-y-1" aria-hidden />
                  <h3 className="mt-7 text-2xl">{a.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{a.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
