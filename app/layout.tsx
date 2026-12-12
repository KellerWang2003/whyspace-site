import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SiteFooter } from "@/components/site-footer";
import { Analytics } from "@vercel/analytics/next";

// The app's brand fonts, self-hosted. Fraunces is cut as drawn (SOFT 0, WONK 0) with weights 300 to 700 and
// its optical sizes (Keller, Dec 9); Instrument Sans is variable.
const fraunces = localFont({
  src: "./fonts/fraunces-latin-vf.woff2",
  weight: "300 700",
  variable: "--font-fraunces",
});

const instrumentSans = localFont({
  src: "./fonts/instrument-sans-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--font-instrument-sans",
});

export const metadata: Metadata = {
  title: "Whyspace",
  description:
    "Whyspace remembers what your team decided and why, so everyone, including their AI tools, stays on the same page.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("h-full antialiased", fraunces.variable, instrumentSans.variable)}>
      <body className="flex min-h-full flex-col">
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
