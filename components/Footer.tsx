import { contact, navLinks } from "@/lib/data";
import Newsletter from "./Newsletter";

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M12 2.2c3.2 0 3.6 0 4.8.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.58 2.2 15.2 2.2 12s0-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.2 8.8 2.2 12 2.2M12 0C8.74 0 8.33 0 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05 0 8.33 0 8.74 0 12s0 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 24 8.74 24 12 24s3.67 0 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s0-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67 0 15.26 0 12 0m0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8m6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88",
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    path: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.02 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07",
  },
  {
    label: "Pinterest",
    href: "https://pinterest.com",
    path: "M12 0a12 12 0 0 0-4.37 23.17c-.1-.94-.2-2.4.04-3.43l1.4-5.96s-.35-.71-.35-1.77c0-1.66.96-2.9 2.16-2.9 1.02 0 1.51.77 1.51 1.68 0 1.03-.65 2.56-.99 3.98-.28 1.19.6 2.16 1.77 2.16 2.13 0 3.76-2.24 3.76-5.48 0-2.87-2.06-4.87-5-4.87-3.4 0-5.4 2.55-5.4 5.19 0 1.03.4 2.13.89 2.73.1.12.11.22.08.34l-.33 1.36c-.05.22-.18.27-.4.16-1.5-.7-2.43-2.89-2.43-4.65 0-3.78 2.75-7.26 7.92-7.26 4.16 0 7.4 2.97 7.4 6.93 0 4.13-2.6 7.46-6.22 7.46-1.21 0-2.36-.63-2.75-1.38l-.75 2.85c-.27 1.04-1 2.35-1.49 3.15A12 12 0 1 0 12 0",
  },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-alabaster/70">
      <div className="container-lux grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="font-serif text-3xl tracking-[0.14em] text-alabaster">WHITE BRIDGE</p>
          <p className="mt-1 text-[0.6rem] uppercase tracking-luxe text-alabaster/50">Villa &amp; Resort · Sri Lanka</p>
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            A private riverside villa on Sri Lanka's south-west coast, where time moves at the pace of the tide.
          </p>
          <ul className="mt-8 flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-alabaster/20 text-alabaster/80 transition hover:border-gold hover:text-gold"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={s.path} /></svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="font-sans text-[0.68rem] font-medium uppercase tracking-luxe text-alabaster">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><a href={l.href} className="transition hover:text-gold">{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h2 className="font-sans text-[0.68rem] font-medium uppercase tracking-luxe text-alabaster">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li><a href={contact.phoneHref} className="transition hover:text-gold">{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`} className="break-all transition hover:text-gold">{contact.email}</a></li>
            <li className="leading-relaxed">Siripathi Road, Kaluwamodara<br />Sri Lanka</li>
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <h2 className="font-sans text-[0.68rem] font-medium uppercase tracking-luxe text-alabaster">Letters from the island</h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Seasonal offers, new experiences and quiet news from White Bridge, a few times a year.
          </p>
          <Newsletter />
        </div>
      </div>

      <div className="border-t border-alabaster/10">
        <div className="container-lux flex flex-col gap-3 py-6 text-xs text-alabaster/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} White Bridge Villa and Resort. All rights reserved.</p>
          <ul className="flex gap-6">
            <li><a href="#" className="transition hover:text-alabaster">Privacy</a></li>
            <li><a href="#" className="transition hover:text-alabaster">Terms</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
