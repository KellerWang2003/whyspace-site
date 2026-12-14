"use client"
// A Bobbin's face: a painted pebble with a small ink face, copied from whyspace-app
// src/renderer/src/app/duet-avatar.tsx and duet-face.ts (the outlines, the colors, the eyes and mouths, the blink,
// the hop and the grin). Change it there first, then copy it here. The paint comes out of the app's watercolor
// filter once (PaintedFill), and each moving part of the face is its own layer in the face's 64 box.
import { useEffect, useRef, type CSSProperties, type ReactNode, type Ref } from "react"
import { cn } from "cn"
import { handPath } from "@/components/brand/hand"
import { mixHex } from "@/components/brand/paint"
import { paintFilterMarkup } from "@/components/brand/paint-filter"
import { PaintedFill } from "@/components/brand/painted-fill"

export type Face = {
  pigment: "apricot" | "sky" | "rose" | "leaf" | "lavender"
  shape: "round" | "note" | "pebble" | "arch" | "triangle" | "drop" | "star"
  eyes: "dots" | "happy" | "wide" | "wink"
  mouth: "smile" | "flat" | "none"
  seed: number
}

/** Your Bobbin on this site: the face the app's screenshots show. */
export const MINE: Face = { pigment: "lavender", shape: "round", eyes: "wink", mouth: "smile", seed: 12 }

// The app's pigments, deepened for Bobbin faces, at the strength its painted marks use, and its one ink.
const PIGMENT_HEX: Record<Face["pigment"], string> = { apricot: "#EE8A35", sky: "#4F92BE", rose: "#E3628F", leaf: "#4F8530", lavender: "#8467C0" }
const PAPER = "#FDFDFC"
const INK = "#2B2B27"
const tint = (f: Face) => mixHex(PIGMENT_HEX[f.pigment], PAPER, 0.45)

type Pt = [number, number]
const ring = (cx: number, cy: number, r: number, n = 8, ry = r): Pt[] =>
  Array.from({ length: n }, (_, i) => [cx + Math.cos((i / n) * Math.PI * 2) * r, cy + Math.sin((i / n) * Math.PI * 2) * ry])
const around = (n: number, r: (i: number) => number, cx = 32, cy = 32, start = -Math.PI / 2): Pt[] =>
  Array.from({ length: n }, (_, i) => {
    const a = start + (i / n) * Math.PI * 2
    return [cx + Math.cos(a) * r(i), cy + Math.sin(a) * r(i)]
  })

// The face's outline in its 64 box, and how far down the face sits so it stays inside a shape that narrows at
// the top (dy).
function outline(f: Face): { d: string; transform?: string; dy: number } {
  const seed = f.seed
  switch (f.shape) {
    case "note":
      return {
        d: handPath(
          [
            [8, 8],
            [56, 8],
            [56, 56],
            [8, 56],
          ],
          { seed, radius: 7, wobble: 1.1, unevenCorners: 0.5 },
        ),
        transform: "rotate(-6 32 32)",
        dy: 0,
      }
    case "pebble":
      return { d: handPath(ring(32, 34, 31, 10, 22), { seed, radius: 12, wobble: 0.9, unevenCorners: 0.3 }), transform: "rotate(-8 32 32)", dy: 1 }
    case "arch": {
      const top = Array.from({ length: 7 }, (_, i): Pt => {
        const a = Math.PI + ((i + 1) / 8) * Math.PI
        return [32 + Math.cos(a) * 23, 30 + Math.sin(a) * 25]
      })
      return { d: handPath([[9, 59], [9, 30], ...top, [55, 30], [55, 59]], { seed, radius: 6, wobble: 0.9, unevenCorners: 0.4 }), dy: 4 }
    }
    case "triangle":
      return {
        d: handPath(
          [
            [32, 0],
            [64, 60],
            [0, 60],
          ],
          { seed, radius: 10, wobble: 1, unevenCorners: 0.4 },
        ),
        dy: 9,
      }
    case "drop":
      return { d: handPath([[32, 1], ...around(14, () => 22, 32, 39, -Math.PI / 4).slice(0, 11)], { seed, radius: 4, wobble: 0.8, unevenCorners: 0.3 }), dy: 6 }
    case "star":
      return {
        d: handPath(
          around(10, (i) => (i % 2 ? 20 : 33), 32, 35),
          { seed, radius: 8, wobble: 0.6, unevenCorners: 0.3 },
        ),
        dy: 3,
      }
    default:
      return { d: handPath(ring(32, 32, 28), { seed, radius: 16, wobble: 1, unevenCorners: 0.3 }), dy: 0 }
  }
}

const LAYER = "pointer-events-none absolute inset-0 size-full overflow-visible"
function Layer({ ref, className, style, children }: { ref?: Ref<SVGSVGElement>; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <svg ref={ref} viewBox="0 0 64 64" aria-hidden className={cn(LAYER, className)} style={style}>
      {children}
    </svg>
  )
}

// The hop it does with its grin: the jump is 10 of the face's 64, so it hops as far at every size.
export const HOP: Keyframe[] = [
  { transform: "translateY(0) scale(1, 1)", offset: 0 },
  { transform: "translateY(0) scale(1.12, 0.86)", offset: 0.14 },
  { transform: "translateY(-15.625%) scale(0.93, 1.09)", offset: 0.42 },
  { transform: "translateY(0) scale(1.1, 0.9)", offset: 0.68 },
  { transform: "translateY(0) scale(0.98, 1.03)", offset: 0.84 },
  { transform: "translateY(0) scale(1, 1)", offset: 1 },
]
const BLINK: Keyframe[] = [
  { transform: "scaleY(1)", offset: 0 },
  { transform: "scaleY(1)", offset: 0.95 },
  { transform: "scaleY(0.1)", offset: 0.965 },
  { transform: "scaleY(1)", offset: 1 },
]

/**
 * One Bobbin. It blinks on its own now and then. `data-joy` on it (the `joy` prop, or set from outside) swaps
 * its usual face for the grin, and `playful` makes it hop and grin under the pointer.
 */
export function BobbinFace({ face = MINE, joy, playful, label, className }: { face?: Face; joy?: boolean; playful?: boolean; label?: string; className?: string }) {
  const all = useRef<HTMLSpanElement>(null)
  const eyes = useRef<SVGSVGElement>(null)
  const o = outline(face)
  const bg = tint(face)
  const dy = o.dy
  const y = 30 + dy
  const L = 23.5
  const R = 40.5
  const dot = (x: number) => <circle cx={x} cy={y} r={3.6} fill={INK} />
  const arc = (x: number) => <path d={`M${x - 3.6} ${y + 1} Q${x} ${y - 4} ${x + 3.6} ${y + 1}`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
  const tall = (x: number) => <ellipse cx={x} cy={y} rx={2.8} ry={4.4} fill={INK} />

  useEffect(() => {
    const el = eyes.current
    const host = all.current
    if (!el || !host || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const blink = el.animate(BLINK, { duration: 6000, iterations: Infinity, delay: -(face.seed % 6) * 1000 })
    blink.pause()
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? blink.play() : blink.pause()))
    io.observe(host)
    return () => {
      io.disconnect()
      blink.cancel()
    }
  }, [face.seed])

  const hop = () => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) all.current?.animate(HOP, { duration: 640, easing: "cubic-bezier(.3, .7, .4, 1)" })
  }

  const shape = `<path d="${o.d}"${o.transform ? ` transform="${o.transform}"` : ""}/>`
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-face=""
      data-joy={joy ? "" : undefined}
      onPointerEnter={playful ? hop : undefined}
      className={cn("group/face relative inline-flex size-20 shrink-0", className)}
    >
      <span ref={all} className="absolute inset-0 origin-[50%_90.625%]">
        <PaintedFill
          color={`bobbin-${face.pigment}-${face.shape}`}
          seed={face.seed}
          // A flat base under the paint fills its lighter blooms, so the color stays deep. The faint sheet under
          // both tells PaintedFill the picture was painted (it looks at a corner, where a face has no paint).
          paint={(w, h) =>
            `<defs>${paintFilterMarkup("p", "soft", face.seed)}</defs><rect width="${w}" height="${h}" fill="#fff" fill-opacity="0.012"/><g transform="scale(${w / 64} ${h / 64})"><g fill="${bg}" opacity="0.55" transform="translate(32 32) scale(0.9) translate(-32 -32)">${shape}</g><g fill="${bg}" filter="url(#p)">${shape}</g></g>`
          }
        />
        <span className={cn("absolute inset-0 transition-opacity duration-150 group-data-joy/face:opacity-0", playful && "group-hover/face:opacity-0")}>
          <Layer ref={eyes} style={{ transformOrigin: `50% ${(y / 64) * 100}%` }}>
            {face.eyes === "dots" && (
              <>
                {dot(L)}
                {dot(R)}
              </>
            )}
            {face.eyes === "happy" && (
              <>
                {arc(L)}
                {arc(R)}
              </>
            )}
            {face.eyes === "wide" && (
              <>
                {tall(L)}
                {tall(R)}
              </>
            )}
            {face.eyes === "wink" && (
              <>
                {dot(L)}
                {arc(R)}
              </>
            )}
          </Layer>
          {face.mouth !== "none" && (
            <Layer>
              {face.mouth === "smile" && <path d={`M27 ${39 + dy} Q32 ${44.5 + dy} 37 ${39 + dy}`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />}
              {face.mouth === "flat" && <path d={`M28 ${41 + dy} H36`} stroke={INK} strokeWidth={3} strokeLinecap="round" />}
            </Layer>
          )}
        </span>
        {/* The grin: happy eyes and an open smile. A face with no mouth only gets the happy eyes. */}
        <Layer className={cn("opacity-0 transition-opacity duration-150 group-data-joy/face:opacity-100", playful && "group-hover/face:opacity-100")}>
          {arc(L)}
          {arc(R)}
          {face.mouth !== "none" && (
            <path d="M26 38 Q32 39.5 38 38 Q37 46 32 46 Q27 46 26 38 Z" transform={`translate(0 ${dy})`} fill={INK} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
          )}
        </Layer>
      </span>
    </span>
  )
}
