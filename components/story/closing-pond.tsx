// The close (Keller, Dec 13): the closing card opened out to the whole width, like the hero, and the footer drawn
// inside the same painting, standing on the pond's water (closing-painting.ts). The painting is baked per screen
// width into public/paintings/closing-*.webp (scripts/bake-paintings.mjs), with the grain laid over it as a tile,
// so it shows without running multi-second SVG filters in the browser.
import { FooterContent } from "@/components/site-footer"

const BAKES: [number, string | null][] = [
  [390, "(max-width: 639px)"],
  [900, "(max-width: 1023px)"],
  [1280, "(max-width: 1280px)"],
  [1440, "(max-width: 1440px)"],
  [1920, "(max-width: 1920px)"],
  [2560, null],
]

export function ClosingPond({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div data-closing className="relative isolate">
      {/* This footer stands in for the layout's plain one, which steps aside while it's on the page. */}
      <style>{"body > footer[data-site-footer] { display: none }"}</style>
      {/* The painting's top is the page's own paper (the cloud bank); its grain comes in softly over the first ~35 px. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ maskImage: "linear-gradient(to bottom, transparent 0, black 35px)" }}>
        <picture>
          {BAKES.slice(0, -1).map(([w, media]) => (
            <source key={w} media={media!} srcSet={`/paintings/closing-${w}.webp`} />
          ))}
          <img
            src={`/paintings/closing-${BAKES[BAKES.length - 1][0]}.webp`}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            className="pointer-events-none absolute inset-0 size-full"
          />
        </picture>
        <div aria-hidden className="absolute inset-0 bg-size-[256px] bg-[url(/paintings/grain.webp)] opacity-50 mix-blend-multiply" />
      </div>
      <section className="px-6 pt-44 pb-104 text-center sm:pb-124">
        <h2 className="mx-auto max-w-3xl type-display-xl text-balance">{title}</h2>
        {children}
      </section>
      <footer>
        <FooterContent onPaint className="pt-32 sm:pt-42" />
      </footer>
    </div>
  )
}
