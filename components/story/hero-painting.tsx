"use client"
// The homepage hero's background (Keller, Dec 13): the painting fills the whole hero instead of sitting in a card,
// with the app shown straight on it. The painting is baked: vistaLow drawn once per screen width into a picture in
// public/paintings (hero-<width>.webp, without its grain), since painting it in the browser took seconds (Keller,
// Dec 13). The grain is a small tile laid over it, the way the painting laid it. The balloon and the windmill's sails
// are drawn live over it so they can move; a paper veil behind the app lets the picture step back; and the near hill
// at the bottom runs out into the page, so the painting ends the way a wash does. A change to the painting, its
// horizon or the hero's height means baking the pictures again (BAKES).
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { cn } from "cn"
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

/** The painting for a hero w x h, as SVG markup without its grain: what the baked pictures are made from. */
export function heroPaintingMarkup(w: number, h: number) {
  const all = vistaLow(w, h, SEED, horizonFor(w), SIDE, true, NEAR)
  return all.replace(`<rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.5" style="mix-blend-mode:multiply"/>`, "")
}

/** The painting's grain alone, for a tile w x h that repeats without a seam: what grain.webp is made from. */
export function heroGrainMarkup(w: number, h: number) {
  const all = vistaLow(w, h, SEED, horizonFor(w), SIDE, true, NEAR)
  const defs = all.slice(0, all.indexOf("</defs>") + 7).replace('baseFrequency="0.75"', 'stitchTiles="stitch" baseFrequency="0.75"')
  return `${defs}<rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.5"/>`
}

// The baked pictures, each the hero's size at that screen width ([width, height] in px, painted at 1.5x, the phone's
// at 2x). A screen takes the first one at least as wide as it (the phone's below 768 px), stretched to the hero.
export const BAKES: [number, number][] = [
  [390, 1650],
  [900, 1182],
  [1100, 1299],
  [1280, 1403],
  [1440, 1495],
  [1680, 1488],
  [1920, 1481],
  [2560, 1481],
]
const mediaOf = (i: number) => (i === 0 ? "(max-width: 767px)" : `(max-width: ${BAKES[i][0]}px)`)
const srcOf = ([w]: [number, number]) => `/paintings/hero-${w}.webp`
const bakeNow = () => BAKES.find((_, i) => i === BAKES.length - 1 || matchMedia(mediaOf(i)).matches)!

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
  // Where they stand in the baked picture, moved with it as it stretches to the hero.
  const at = size && (() => {
    const [bw, bh] = bakeNow()
    const [sx, sy] = [size[0] / bw, size[1] / bh]
    const m = vistaMarks(bw, bh, SEED, horizonFor(bw), SIDE)
    const k = Math.sqrt(sx * sy)
    return {
      balloon: { x: m.balloon.x * sx, y: m.balloon.y * sy, s: m.balloon.s * k },
      hub: { x: m.hub.x * sx, y: m.hub.y * sy, s: m.hub.s * k },
    }
  })()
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

/**
 * The painting behind the whole hero. Put it first in a `relative isolate` box; it fills it. It says `data-ready`
 * once its picture is in, for what waits on it.
 */
export function HeroPainting({ className }: { className?: string }) {
  const img = useRef<HTMLImageElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    // The picture can be in before the page wakes up.
    if (img.current?.complete && img.current.naturalWidth > 0) setReady(true)
  }, [])
  return (
    // The painting's grain stops softly at the very bottom, where the hill has already turned to paper.
    <div aria-hidden data-ready={ready ? "" : undefined} className={cn("absolute inset-0 -z-10 mask-b-from-90%", className)}>
      <picture>
        {BAKES.slice(0, -1).map((b, i) => (
          <source key={b[0]} media={mediaOf(i)} srcSet={srcOf(b)} />
        ))}
        <img
          ref={img}
          src={srcOf(BAKES[BAKES.length - 1])}
          alt=""
          fetchPriority="high"
          draggable={false}
          onLoad={() => setReady(true)}
          className="pointer-events-none absolute inset-0 size-full saturate-75"
        />
      </picture>
      <div aria-hidden className="absolute inset-0 bg-size-[256px] bg-[url(/paintings/grain.webp)] opacity-65 mix-blend-multiply" />
      <MovingParts />
      <div className="absolute inset-0 paint-veil" />
    </div>
  )
}
