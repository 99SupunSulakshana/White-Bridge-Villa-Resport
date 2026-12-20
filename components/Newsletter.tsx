"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Newsletter() {
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Placeholder: connect to your email marketing provider.
    setDone(true);
  };

  if (done) {
    return <p className="mt-5 text-sm text-gold" role="status">Thank you. Letters from the island will find you soon.</p>;
  }

  return (
    <form onSubmit={submit} className="mt-5 flex border-b border-alabaster/30 focus-within:border-gold">
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Your email address"
        autoComplete="email"
        className="min-w-0 flex-1 bg-transparent py-3 text-sm text-alabaster placeholder:text-alabaster/40 focus:outline-none"
      />
      <button type="submit" aria-label="Subscribe" className="grid w-11 place-items-center text-alabaster/80 transition hover:text-gold">
        <ArrowRight size={18} strokeWidth={1.4} />
      </button>
    </form>
  );
}
