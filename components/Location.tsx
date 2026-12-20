import { Car, Mail, MapPin, Phone } from "lucide-react";
import { contact, distances } from "@/lib/data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.9.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.43-9.45 9.43m8.04-17.47A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.65l6.04-1.58a11.3 11.3 0 0 0 5.43 1.38h.01c6.26 0 11.36-5.1 11.37-11.36 0-3.04-1.18-5.89-3.33-8.04" />
    </svg>
  );
}

export default function Location() {
  return (
    <section id="location" aria-labelledby="location-title" className="section">
      <div className="container-lux">
        <SectionHeading
          id="location-title"
          eyebrow="Location & Contact"
          title="Find your way to us"
          intro="On the banks of the Bentota River in Kaluwamodara: minutes from golden beaches and the river mouth, a world away from the crowds."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden border border-charcoal/10 bg-sand sm:aspect-[16/11]">
              <iframe
                title="Map showing White Bridge Villa and Resort in Kaluwamodara, Sri Lanka"
                src="https://www.openstreetmap.org/export/embed.html?bbox=79.975%2C6.405%2C80.035%2C6.455&layer=mapnik&marker=6.4300%2C80.0050"
                className="absolute inset-0 h-full w-full grayscale-[60%] sepia-[15%]"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="mt-4 flex items-start gap-2 text-sm text-charcoal/65">
              <MapPin size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-olive" /> {contact.address}
            </p>
          </Reveal>

          <div className="lg:col-span-5">
            <Reveal delay={100}>
              <h3 className="font-sans text-[0.7rem] font-medium uppercase tracking-luxe text-charcoal/60">Getting here</h3>
              <ul className="mt-5 divide-y divide-charcoal/10 border-y border-charcoal/10">
                {distances.map((d) => (
                  <li key={d.place} className="flex items-center justify-between gap-4 py-4">
                    <span className="text-sm text-charcoal/80">{d.place}</span>
                    <span className="flex shrink-0 items-center gap-1.5 font-serif text-lg text-charcoal">
                      <Car size={14} strokeWidth={1.5} className="text-olive" aria-label={d.mode} /> {d.time}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={200}>
              <h3 className="mt-12 font-sans text-[0.7rem] font-medium uppercase tracking-luxe text-charcoal/60">Speak with our hosts</h3>
              <div className="mt-5 grid gap-3">
                <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-charcoal hover:bg-[#1fb857]">
                  <WhatsAppIcon /> Chat on WhatsApp
                </a>
                <div className="grid gap-3 sm:grid-cols-2">
                  <a href={`mailto:${contact.email}`} className="btn-outline">
                    <Mail size={16} strokeWidth={1.5} /> Email
                  </a>
                  <a href={contact.phoneHref} className="btn-outline">
                    <Phone size={16} strokeWidth={1.5} /> Call
                  </a>
                </div>
                <p className="mt-2 text-center text-xs text-charcoal/55">
                  {contact.email} · {contact.phone}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
