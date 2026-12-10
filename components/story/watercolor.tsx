"use client"
// The painted landscape the app sits on in the hero (one valley, at sunrise and under the moon), and the meadow of
// the card that closes the page. The pictures are in landscape.ts and scenes.ts; here each is
// painted once into a bitmap (PaintedFill), so it never repaints while the page moves.
import { PaintedFill } from "@/components/brand/painted-fill"
import { valley, valleyNight } from "@/components/story/landscape"
import { meadow } from "@/components/story/scenes"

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

/** A meadow with a path through it, under a morning sky clear for words: the closing card (Keller, Dec 9). */
export function Meadow({ seed = 7, className }: { seed?: number; className?: string }) {
  return <PaintedFill color="field-meadow" seed={seed} paint={(w, h) => meadow(w, h, seed)} className={className} />
}
