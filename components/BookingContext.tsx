"use client";

import { createContext, ReactNode, useCallback, useContext, useState } from "react";
import BookingModal from "./BookingModal";

export type BookingPrefill = {
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  suite?: string;
};

type Ctx = { openBooking: (prefill?: BookingPrefill) => void };

const BookingCtx = createContext<Ctx | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill>({});
  const [session, setSession] = useState(0);

  const openBooking = useCallback((p: BookingPrefill = {}) => {
    setPrefill(p);
    setSession((s) => s + 1); // remount form so it picks up the new prefill
    setOpen(true);
  }, []);

  return (
    <BookingCtx.Provider value={{ openBooking }}>
      {children}
      <BookingModal key={session} open={open} prefill={prefill} onClose={() => setOpen(false)} />
    </BookingCtx.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingCtx);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
