import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: "White Bridge Villa and Resort · Kaluwamodara, Sri Lanka",
  description:
    "A boutique luxury villa and resort on the Bentota River in Kaluwamodara, Sri Lanka. Private pool suites, a personal chef, Ayurvedic spa rituals and curated island experiences.",
  openGraph: {
    title: "White Bridge Villa and Resort · Sri Lanka",
    description: "Where the river slows time. Four private suites on Sri Lanka's south-west coast.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#FAF9F6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-alabaster">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
