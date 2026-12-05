import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SiteFooter } from "@/components/site-footer";

// The app's brand fonts, self-hosted. Geist Serif ships one weight; Instrument Sans is variable.
const geistSerif = localFont({
  src: "./fonts/geist-serif-vf.woff2",
  weight: "400",
  variable: "--font-geist-serif",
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
    <html lang="en" className={cn("h-full antialiased", geistSerif.variable, instrumentSans.variable)}>
      <body className="flex min-h-full flex-col">
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
