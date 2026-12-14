// Small watercolor pictures for the feature cards: pre-baked from painted-icon-art.ts into
// public/paintings/icon-*.webp (scripts/bake-paintings.mjs), so cards show crisp painted artwork without live SVG filters.
import { cn } from "cn"
import type { IconArt } from "@/components/story/painted-icon-art"

export type Art = IconArt

export function PaintedIcon({ art, className }: { art: Art; className?: string }) {
  return (
    <div aria-hidden className={cn("relative h-35 w-50", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/paintings/icon-${art}.webp`}
        alt=""
        width={200}
        height={140}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="pointer-events-none size-full"
      />
    </div>
  )
}
