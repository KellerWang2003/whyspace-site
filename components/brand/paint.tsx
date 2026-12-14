"use client"
// Paint for the site: the app's thread system (painted ribbons, hoops and bows, from whyspace-app
// src/renderer/src/components/brand/illo/kit.tsx) and a soft watercolor wash. Change the look there first,
// then copy it here. Pigments are painted art, so they keep their own colors.
import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { cn } from "cn"
import { blobPath, handPath, PIGMENT, rng } from "@/components/brand/hand"
import { paintFilterMarkup } from "@/components/brand/paint-filter"
import { PaintedFill } from "@/components/brand/painted-fill"

export type P = [number, number]


/** The marker texture: a flat, cut stroke with a slightly rough edge, pigment pooling in the middle,
    paper grain speckling through and a darker rim. */
function Marker({ id, seed = 1 }: { id: string; seed?: number }) {
  return (
    <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={2} seed={seed} result="edge" />
      <feDisplacementMap in="SourceGraphic" in2="edge" scale={3} xChannelSelector="R" yChannelSelector="G" result="cut" />
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves={3} seed={seed + 8} result="wash" />
      <feColorMatrix in="wash" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.15" result="poolMask" />
      <feComposite in="cut" in2="poolMask" operator="in" result="pool" />
      <feBlend in="pool" in2="cut" mode="multiply" result="pooled" />
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={2} seed={seed + 2} result="grain" />
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.6 0.85" result="grainMask" />
      <feComposite in="grainMask" in2="cut" operator="in" result="speck" />
      <feBlend in="speck" in2="pooled" mode="screen" result="grained" />
      <feMorphology in="cut" operator="erode" radius={1.5} result="er" />
      <feGaussianBlur in="er" stdDeviation={2} result="erb" />
      <feComposite in="cut" in2="erb" operator="out" result="rim" />
      <feComponentTransfer in="rim" result="rimSoft">
        <feFuncA type="linear" slope={0.5} />
      </feComponentTransfer>
      <feBlend in="rimSoft" in2="grained" mode="multiply" />
    </filter>
  )
}

const FilterCtx = createContext("")

/** A sheet to paint ribbons on. `viewBox` sets its own units; it scales to its box. */
export function Scene({
  viewBox = "0 0 240 240",
  className,
  style,
  seed = 5,
  children,
}: {
  viewBox?: string
  className?: string
  style?: CSSProperties
  seed?: number
  children: ReactNode
}) {
  const id = `paint-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`
  return (
    <svg viewBox={viewBox} aria-hidden className={cn("block overflow-visible", className)} style={{ isolation: "isolate", ...style }}>
      <defs>
        <Marker id={id} seed={seed} />
      </defs>
      <FilterCtx.Provider value={id}>{children}</FilterCtx.Provider>
    </svg>
  )
}

/** One painted layer. Layers multiply, so where two ribbons cross the color deepens. `opaque` lays it on
    top instead: a thread crossing itself, or a card on a thread, stays one color. */
export function Layer({ children, opacity = 0.9, opaque }: { children: ReactNode; opacity?: number; opaque?: boolean }) {
  const id = useContext(FilterCtx)
  return (
    <g style={opaque ? undefined : { mixBlendMode: "multiply" }} opacity={opaque ? 1 : opacity}>
      <g filter={`url(#${id})`}>{children}</g>
    </g>
  )
}

type Seg = { p1: P; c1: P; c2: P; p2: P }
function segments(pts: P[]): Seg[] {
  const out: Seg[] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[i + 2] ?? p2
    out.push({
      p1,
      p2,
      c1: [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6],
      c2: [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6],
    })
  }
  return out
}
const f = (n: number) => n.toFixed(1)
const pathOf = (segs: Seg[]) =>
  segs.reduce(
    (d, s) => d + ` C${f(s.c1[0])} ${f(s.c1[1])} ${f(s.c2[0])} ${f(s.c2[1])} ${f(s.p2[0])} ${f(s.p2[1])}`,
    `M${f(segs[0].p1[0])} ${f(segs[0].p1[1])}`,
  )
const unit = (a: P, b: P): P => {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    l = Math.hypot(dx, dy) || 1
  return [dx / l, dy / l]
}

export type End = "cut" | "notch" | "none"

function endShape(e: P, t: P, w: number, kind: End, flip = false) {
  if (kind === "none") return ""
  const n: P = [-t[1], t[0]],
    h = w / 2
  const a: P = [e[0] + n[0] * h, e[1] + n[1] * h],
    b: P = [e[0] - n[0] * h, e[1] - n[1] * h]
  const out = (p: P, k: number): P => [p[0] + t[0] * k, p[1] + t[1] * k]
  const pts: P[] =
    kind === "notch"
      ? [a, out(a, w * 0.85), out(e, w * 0.32), out(b, w * 0.85), b]
      : flip
        ? [a, out(a, w * 0.12), out(b, w * 0.5), b]
        : [a, out(a, w * 0.5), out(b, w * 0.12), b]
  return `M${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join(" L")} Z`
}

/** A wide, flat ribbon through `pts`, the thread in Whyspace's pictures. With `draw` it paints itself on
    when its section scrolls in (or at once with `play`), `delay` seconds after. */
export function Ribbon({
  pts,
  w = 22,
  color,
  start = "cut",
  end = "notch",
  draw,
  delay = 0,
  opacity,
  opaque,
}: {
  pts: P[]
  w?: number
  color: string
  start?: End
  end?: End
  draw?: boolean
  delay?: number
  opacity?: number
  opaque?: boolean
}) {
  const segs = segments(pts)
  const first = segs[0],
    last = segs[segs.length - 1]
  const s0 = unit(first.c1[0] === first.p1[0] && first.c1[1] === first.p1[1] ? first.p2 : first.c1, first.p1)
  const e1 = unit(last.c2[0] === last.p2[0] && last.c2[1] === last.p2[1] ? last.p1 : last.c2, last.p2)
  // The filter sizes itself from the path's box, which ignores the stroke: keep a box around the whole ribbon.
  const xs = pts.map((p) => p[0]),
    ys = pts.map((p) => p[1]),
    pad = w * 1.6
  const ends = draw ? { className: "ribbon-end", style: { animationDelay: `${delay + 1.1}s` } } : {}
  return (
    <Layer opacity={opacity} opaque={opaque}>
      <rect
        x={Math.min(...xs) - pad}
        y={Math.min(...ys) - pad}
        width={Math.max(...xs) - Math.min(...xs) + pad * 2}
        height={Math.max(...ys) - Math.min(...ys) + pad * 2}
        fill="none"
      />
      <path
        d={pathOf(segs)}
        fill="none"
        stroke={color}
        strokeWidth={w}
        strokeLinecap="butt"
        strokeLinejoin="round"
        pathLength={100}
        className={draw ? "ribbon-draw" : undefined}
        style={draw ? { animationDelay: `${delay}s` } : undefined}
      />
      <path d={endShape(first.p1, s0, w, start, true)} fill={color} />
      <path d={endShape(last.p2, e1, w, end)} fill={color} {...ends} />
    </Layer>
  )
}

/** A ring of ribbon. */
export function Hoop({ cx, cy, rx, ry, rot = 0, w = 18, color }: { cx: number; cy: number; rx: number; ry: number; rot?: number; w?: number; color: string }) {
  return (
    <Layer>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${rot} ${cx} ${cy})`} fill="none" stroke={color} strokeWidth={w} />
    </Layer>
  )
}

/** A bow: two loops with an open middle, two notched tails and a knot. Laid on top, so the knot stays one
    color over the threads it ties. */
export function Bow({ x, y, color, s = 1, angle = 0 }: { x: number; y: number; color: string; s?: number; angle?: number }) {
  const loop =
    "M0 0 C -8 -20, -36 -28, -42 -12 C -46 0, -30 10, 0 0 Z M-8 -3 C -14 -12, -30 -18, -33 -10 C -35 -3, -24 2, -8 -3 Z"
  const tail = (dir: number) =>
    `M${-4 * dir} 2 C ${-8 * dir} 14, ${-14 * dir} 24, ${-20 * dir} 36 L ${-12 * dir} 31 L ${-8 * dir} 39 C ${-4 * dir} 26, 0 14, ${4 * dir} 3 Z`
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`}>
      <Layer opaque>
        <path d={tail(1)} fill={color} />
        <path d={tail(-1)} fill={color} />
      </Layer>
      <Layer opaque>
        <path d={loop} fill={color} fillRule="evenodd" />
        <path d={loop} fill={color} fillRule="evenodd" transform="scale(-1 1)" />
      </Layer>
      <Layer opaque>
        <rect x={-7} y={-7} width={14} height={13} rx={5} fill={color} />
      </Layer>
    </g>
  )
}

// The gray of the written lines on a card, like the sign-in art's.
const LINES = "rgba(70,66,56,0.26)"

/** A painted card pegged to a thread at (x, y): a decision, ● decided or ○ open, or a picture. Its top
    middle hangs from the peg; `tilt` turns it. `s` scales it (46 x 58 at 1). */
export function Card({
  x,
  y,
  fill,
  mark = "decided",
  tilt = 0,
  s = 1,
  ink = "#3F4A2A",
  wood = "#d9b88e",
}: {
  x: number
  y: number
  fill: string
  mark?: "decided" | "open" | "picture"
  tilt?: number
  s?: number
  ink?: string
  wood?: string
}) {
  const cw = 46,
    ch = 58
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
      <Layer opaque>
        <rect x={-cw / 2} y={1} width={cw} height={ch} rx={4} fill={fill} />
      </Layer>
      <Layer opaque>
        {mark === "picture" ? (
          <>
            <rect x={-cw / 2 + 6} y={9} width={cw - 12} height={26} rx={2} fill="#9fc5e3" />
            <path d={`M${-cw / 2 + 6} 35 L-6 22 L4 30 L10 25 L${cw / 2 - 6} 35 Z`} fill="#7a9a4a" />
            <circle cx={9} cy={16} r={3.2} fill="#f1b348" />
            <rect x={-cw / 2 + 6} y={42} width={26} height={4} rx={2} fill={LINES} />
          </>
        ) : (
          <>
            {mark === "decided" ? (
              <circle cx={-cw / 2 + 10} cy={14} r={3.6} fill={ink} />
            ) : (
              <circle cx={-cw / 2 + 10} cy={14} r={3} fill="none" stroke={ink} strokeWidth={1.5} />
            )}
            <rect x={-cw / 2 + 17} y={11.5} width={22} height={5} rx={2.5} fill={LINES} />
            <rect x={-cw / 2 + 7} y={27} width={32} height={4} rx={2} fill={LINES} />
            <rect x={-cw / 2 + 7} y={36} width={24} height={4} rx={2} fill={LINES} />
            <rect x={-cw / 2 + 7} y={45} width={28} height={4} rx={2} fill={LINES} />
          </>
        )}
      </Layer>
      <Layer opaque>
        <rect x={-3.5} y={-7} width={7} height={15} rx={1.5} fill={wood} />
        {/* The clip's spring hole, so it reads as a real clothespin (Keller, Dec 10). */}
        <circle cx={0} cy={-2.6} r={1.5} fill="#9a7650" />
      </Layer>
    </g>
  )
}

/** A spool the thread comes off, standing at (x, y). 32 x 46 at 1. */
export function Spool({ x, y, s = 1, color, wood = "#d9b88e" }: { x: number; y: number; s?: number; color: string; wood?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Layer opaque>
        <rect x={-10} y={-16} width={20} height={32} rx={3} fill={color} />
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={-10} y={-16 + i * 4.2} width={20} height={1.3} fill="rgba(0,0,0,0.18)" />
        ))}
      </Layer>
      <Layer opaque>
        <rect x={-16} y={-23} width={32} height={8} rx={3} fill={wood} />
        <rect x={-16} y={15} width={32} height={8} rx={3} fill={wood} />
      </Layer>
    </g>
  )
}

// ---------------------------------------------------------------- wash

const WASH_HEX = {
  leaf: [PIGMENT.leaf, PIGMENT.leafWash],
  apricot: [PIGMENT.apricot, PIGMENT.apricotWash],
  sky: [PIGMENT.sky, PIGMENT.skyWash],
  rose: [PIGMENT.rose, PIGMENT.roseWash],
  lavender: [PIGMENT.lavender, PIGMENT.lavenderWash],
} as const
export type WashColor = keyof typeof WASH_HEX

const rgb = (h: string) => {
  const n = parseInt(h.slice(1), 16)
  return [n >> 16, (n >> 8) & 255, n & 255]
}
/** `a` mixed into `b`, `t` of the way (whyspace-app components/brand/tint.ts). */
export const mixHex = (a: string, b: string, t: number) => {
  const x = rgb(a),
    y = rgb(b)
  return "#" + x.map((v, i) => Math.round(v * t + y[i] * (1 - t)).toString(16).padStart(2, "0")).join("")
}

// Where an edge wash sits, and which way it fades out toward the middle. Literal classes, so Tailwind sees them.
const CORNER = {
  "top-left": "-top-16 -left-12 mask-r-from-35% mask-b-from-30%",
  "top-right": "-top-16 -right-12 mask-l-from-35% mask-b-from-30%",
  "bottom-left": "-bottom-16 -left-12 mask-r-from-35% mask-t-from-30%",
  "bottom-right": "-bottom-16 -right-12 mask-l-from-35% mask-t-from-30%",
} as const
export type Corner = keyof typeof CORNER

// The wash, painted once: a soft splash of pigment (the nav's) with a little of what watercolor leaves as it
// dries, kept quiet (Keller, Dec 6): two faint pools where more water sat, and a couple of tiny drops near
// the edge. Everything is placed from the corner it grows out of, by the seed.
function washMarkup(w: number, h: number, corner: Corner, seed: number, pigment: string, wash: string, strength: number) {
  const r = rng(seed * 7 + 1)
  const fx = corner.endsWith("right"),
    fy = corner.startsWith("bottom")
  const X = (u: number) => (fx ? 1 - u : u) * w
  const Y = (v: number) => (fy ? 1 - v : v) * h
  const base = mixHex(pigment, wash, strength)
  const deep = mixHex(pigment, wash, strength * 1.6)
  const b = 50
  const m = Math.min(w, h)
  // Pools are wet in wet: no edge of their own, just a little more pigment fading into the rest.
  let out = `<defs>${paintFilterMarkup("p", "painted", seed)}<filter id="pb" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${(m * 0.06).toFixed(1)}"/></filter></defs>`
  out += `<path fill="${base}" filter="url(#p)" d="${handPath(
    [
      [-b, -b],
      [w + b, -b],
      [w + b, h + b],
      [-b, h + b],
    ],
    { seed, radius: 60, wobble: 10 },
  )}"/>`
  const at = (x: number, y: number, size: number) => `transform="translate(${(x - size / 2).toFixed(1)} ${(y - size / 2).toFixed(1)})"`
  for (let i = 0; i < 2; i++) {
    const size = m * (0.3 + r() * 0.2)
    out += `<g ${at(X(0.1 + r() * 0.3), Y(0.1 + r() * 0.35), size)}><path fill="${deep}" opacity="${(0.3 + r() * 0.15).toFixed(2)}" filter="url(#pb)" d="${blobPath(size, seed * 13 + i)}"/></g>`
  }
  for (let i = 0; i < 3; i++) {
    const size = 3 + r() * 4
    out += `<g ${at(X(0.3 + r() * 0.25), Y(0.2 + r() * 0.4), size)}><path fill="${deep}" opacity="${(0.5 + r() * 0.2).toFixed(2)}" d="${blobPath(size, seed * 19 + i)}"/></g>`
  }
  return out
}

// How a wash comes up: water lands and wicks outward through the paper. Several pools start one after another
// near the corner and spread fast, then slower and slower, until they meet; their edge stays ragged the whole
// way (it's displaced by noise at a fixed size, so it never just scales up). The paper is darker while wet and
// dries a little lighter.
const SPREAD = "cubic-bezier(0.25, 0.55, 0.35, 1)"

function spreadPools(w: number, h: number, corner: Corner, seed: number) {
  const r = rng(seed * 31 + 3)
  const fx = corner.endsWith("right"),
    fy = corner.startsWith("bottom")
  const X = (u: number) => (fx ? 1 - u : u) * w
  const Y = (v: number) => (fy ? 1 - v : v) * h
  const far = Math.hypot(w, h)
  const pools = [{ x: X(0.22), y: Y(0.28), r: far * 1.05, delay: 0, dur: 3000 }]
  for (let i = 0; i < 5; i++)
    pools.push({
      x: X(0.1 + r() * 0.45),
      y: Y(0.1 + r() * 0.5),
      r: far * (0.25 + r() * 0.35),
      delay: 200 + i * 160 + r() * 160,
      dur: 1400 + r() * 1000,
    })
  return pools
}

/** Plays a wash coming up (see SPREAD). The design system's motion demo calls it on every replay. */
export function spreadWash(svg: Element) {
  for (const el of svg.querySelectorAll<SVGElement>("[data-pool]")) {
    const delay = Number(el.dataset.delay),
      dur = Number(el.dataset.dur)
    // A drop lands first, then the pool spreads from it.
    el.animate([{ transform: "scale(0)" }, { transform: "scale(0.025)", offset: 0.08 }, { transform: "scale(1)" }], {
      duration: dur,
      delay,
      easing: SPREAD,
      fill: "backwards",
    })
  }
  for (const el of svg.querySelectorAll<SVGElement>("[data-wet]"))
    el.animate([{ opacity: 0.5 }, { opacity: 0.5, offset: 0.3 }, { opacity: 0 }], { duration: 3400, easing: "ease-out", fill: "backwards" })
}

function WashBloom({ corner, seed, wet, paint }: { corner: Corner; seed: number; wet: string; paint: (w: number, h: number) => string }) {
  const id = `wb-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`
  const box = useRef<SVGSVGElement>(null)
  const [[w, h], setSize] = useState<[number, number]>([0, 0])
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize([Math.round(e.contentRect.width), Math.round(e.contentRect.height)]))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  // Comes up once, the first time it's on screen, unless the computer asks for less motion.
  useEffect(() => {
    const el = box.current
    if (!el || !w || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      seen.disconnect()
      spreadWash(el)
    })
    seen.observe(el)
    return () => seen.disconnect()
  }, [w])
  const pools = w ? spreadPools(w, h, corner, seed) : []
  return (
    <svg ref={box} data-wash-bloom className="absolute inset-0 size-full overflow-visible" aria-hidden>
      {w > 0 && (
        <>
          <defs>
            <filter id={`${id}-edge`} x="-30%" y="-30%" width="160%" height="160%">
              <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves={4} seed={seed} />
              <feDisplacementMap in="SourceGraphic" scale={46} xChannelSelector="R" yChannelSelector="G" />
              <feGaussianBlur stdDeviation={2} />
            </filter>
            <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x={-w} y={-h} width={w * 3} height={h * 3}>
              <g filter={`url(#${id}-edge)`}>
                {pools.map((p, i) => (
                  <circle
                    key={i}
                    data-pool
                    data-delay={Math.round(p.delay)}
                    data-dur={Math.round(p.dur)}
                    cx={p.x}
                    cy={p.y}
                    r={p.r}
                    fill="white"
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                  />
                ))}
              </g>
            </mask>
          </defs>
          <g mask={`url(#${id}-m)`}>
            <g
              dangerouslySetInnerHTML={{
                __html: paint(w, h).replaceAll('id="p', `id="${id}p`).replaceAll("url(#p", `url(#${id}p`),
              }}
            />
            <rect data-wet x={-50} y={-50} width={w + 100} height={h + 100} fill={wet} opacity={0} />
          </g>
        </>
      )}
    </svg>
  )
}

/** The paper's watercolor: the same painted texture as the app's nav backdrop, a splash of pigment tucked
    into one corner of a section and fading out before the middle. Decoration only: it stays at the edges,
    never behind the thing a section is about. `bloom` makes it come up like water spreading the first time
    it's on screen. The parent needs `relative isolate overflow-hidden`. */
export function Wash({
  color = "leaf",
  corner = "top-left",
  seed = 11,
  strength = 0.12,
  bloom = false,
  className,
}: {
  color?: WashColor
  corner?: Corner
  seed?: number
  /** How much pigment goes into the wash color. */
  strength?: number
  bloom?: boolean
  className?: string
}) {
  const [pigment, wash] = WASH_HEX[color]
  const paint = (w: number, h: number) => washMarkup(w, h, corner, seed, pigment, wash, strength)
  return (
    <div aria-hidden className={cn("pointer-events-none absolute -z-10 h-100 w-150", CORNER[corner], className)}>
      {bloom ? <WashBloom corner={corner} seed={seed} wet={mixHex(pigment, wash, strength * 2.5)} paint={paint} /> : <PaintedFill color={`${color}-${corner}-${strength}`} seed={seed} paint={paint} maxDpr={1} />}
    </div>
  )
}

/** A colored card's ground, like the app's project cards: the whole card a very pale tint of its color
    (never the gray layer under it), with the color itself painted across the top and fading down into it. */
export function CardWash({ color = "leaf", seed = 3, className }: { color?: WashColor; seed?: number; className?: string }) {
  const [pigment, wash] = WASH_HEX[color]
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ backgroundColor: cardTint(color) }} />
      <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 top-0 -z-10 h-3/5 mask-b-from-20%", className)}>
        <PaintedFill color={mixHex(pigment, wash, 0.06)} seed={seed} radius={20} wobble={4} bleed={30} maxDpr={1} />
      </div>
    </>
  )
}

/** The pale ground of a card in `color`: its wash, mostly paper. */
export const cardTint = (color: WashColor) => mixHex(WASH_HEX[color][1], PAPER, 0.5)
const PAPER = "#fdfdfc"
