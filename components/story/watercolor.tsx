"use client"
// The painted landscape the app sits on in the hero, the ground of the card that closes the page, and the night
// in Bobbin's part: one valley, at sunrise and under the moon. The pictures are in landscape.ts; here each is
// painted once into a bitmap (PaintedFill), so it never repaints while the page moves.
import { PaintedFill } from "@/components/brand/painted-fill"
import { valley, valleyNight } from "@/components/story/landscape"

/** `low` paints the valley from further back: its ridges along the bottom, the sky clear for words. `night` is the same valley under the moon. */
export function Watercolor({ seed = 4, low, night, className }: { seed?: number; low?: boolean; night?: boolean; className?: string }) {
  return (
    <PaintedFill
      color={night ? "field-valley-night" : low ? "field-valley-low" : "field-valley"}
      seed={seed}
      paint={(w, h) => (night ? valleyNight(w, h, seed) : valley(w, h, seed, low))}
      className={className}
    />
  )
}
