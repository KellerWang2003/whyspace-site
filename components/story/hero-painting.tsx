"use client"
// The homepage hero's background (Keller, Dec 13): the painting fills the whole hero instead of sitting in a card,
// with the app shown straight on it. The picture is painted once (PaintedFill); the balloon and the windmill's sails
// are drawn live over it so they can move; a paper veil behind the app lets the picture step back; and the near
// hill at the bottom runs out into the page, so the painting ends the way a wash does.
import { useLayoutEffect, useRef, useState } from "react"
import { cn } from "cn"
import { PaintedFill } from "@/components/brand/painted-fill"
import { balloonMarkup, sailsMarkup, vistaLow, vistaMarks } from "@/components/story/vista"

const SEED = 4
// The horizon, in px from the top (Keller's sketch: about three quarters down a 900 px tall first screen), and on
// a phone a little higher so the land shows behind the first steps.
const HORIZON = 770
const HORIZON_PHONE = 520
// How far in from each edge the land shows beside the app, as a fraction of the width.
const SIDE = 0.15
// How tall the near hill stands above the bottom of the hero.
const NEAR = 320

const horizonFor = (w: number) => (w < 768 ? HORIZON_PHONE : HORIZON)

/** The balloon and the windmill's sails, drawn over the painting where it left room for them. */
function MovingParts() {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<[number, number] | null>(null)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize([Math.round(e.contentRect.width), Math.round(e.contentRect.height)]))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const at = size && vistaMarks(size[0], size[1], SEED, horizonFor(size[0]), SIDE)
  return (
    <div ref={box} aria-hidden className="pointer-events-none absolute inset-0">
      {size && at && (
        <svg width={size[0]} height={size[1]} className="absolute inset-0">
          <g transform={`translate(${at.balloon.x} ${at.balloon.y})`}>
            <g className="animate-drift" dangerouslySetInnerHTML={{ __html: balloonMarkup(at.balloon.s) }} />
          </g>
          <g transform={`translate(${at.hub.x} ${at.hub.y})`}>
            <g className="animate-sails" dangerouslySetInnerHTML={{ __html: sailsMarkup(at.hub.s) }} />
          </g>
        </svg>
      )}
    </div>
  )
}

/** The painting behind the whole hero. Put it first in a `relative isolate` box; it fills it. */
export function HeroPainting({ className }: { className?: string }) {
  return (
    // The painting's grain stops softly at the very bottom, where the hill has already turned to paper.
    <div aria-hidden className={cn("absolute inset-0 -z-10 mask-b-from-90%", className)}>
      <PaintedFill
        color="hero-valley"
        seed={SEED}
        paint={(w, h) => vistaLow(w, h, SEED, horizonFor(w), SIDE, true, NEAR)}
        className="saturate-75"
      />
      <MovingParts />
      <div className="absolute inset-0 paint-veil" />
    </div>
  )
}
