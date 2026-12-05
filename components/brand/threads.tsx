// Painted threads for the site, from the app's brand kit (whyspace-app,
// src/renderer/src/components/brand/ribbons.tsx and hand.ts): the marker filter, the pigments and the
// smooth line through points. Change them there first, then copy them here.
// Server-rendered SVG: threads draw themselves in once with CSS (`ws-draw` in globals.css).
import { cn } from "cn"

export const PIGMENT = {
  forest: "#40542E",
  leaf: "#7A9A4A",
  apricot: "#F1B348",
  sky: "#75A6C4",
  rose: "#E97EA1",
  lavender: "#9C88CB",
} as const

export type Pt = [number, number]

/** A smooth line through the points (Catmull-Rom as cubic Béziers). */
export function smooth(pts: Pt[]) {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[i + 2] ?? p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return d
}

/** The marker filter: a flat, cut stroke with a slightly rough edge, pigment pooling in the middle,
    paper grain showing through and a darker rim. */
export function Marker({ id }: { id: string }) {
  return (
    <filter id={id} x="-20%" y="-40%" width="140%" height="180%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={2} seed={1} result="edge" />
      <feDisplacementMap in="SourceGraphic" in2="edge" scale={3} xChannelSelector="R" yChannelSelector="G" result="cut" />
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves={3} seed={9} result="wash" />
      <feColorMatrix in="wash" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.15" result="poolMask" />
      <feComposite in="cut" in2="poolMask" operator="in" result="pool" />
      <feBlend in="pool" in2="cut" mode="multiply" result="pooled" />
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={2} seed={3} result="grain" />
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

export type ThreadSpec = {
  pts: Pt[]
  color: string
  width?: number
  /** Seconds before it starts drawing in. */
  delay?: number
}

/** A canvas of painted threads. `w`×`h` is the viewBox; place crisp HTML on top with percentages. */
export function Threads({
  id,
  w,
  h,
  threads,
  className,
  children,
  blend = true,
}: {
  id: string
  w: number
  h: number
  threads: ThreadSpec[]
  className?: string
  children?: React.ReactNode
  /** Overlaps multiply, like paint. Off on a dark ground, where multiply would hide the thread. */
  blend?: boolean
}) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={cn("block overflow-visible", className)} aria-hidden>
      <defs>
        <Marker id={id} />
      </defs>
      {threads.map((t, i) => (
        <g key={i} filter={`url(#${id})`} style={blend ? { mixBlendMode: "multiply" } : undefined}>
          {/* An invisible rect the size of the canvas, so the filter never clips the stroke. */}
          <rect x={-40} y={-40} width={w + 80} height={h + 80} fill="none" stroke="none" />
          <path
            d={smooth(t.pts)}
            pathLength={100}
            className="ws-draw"
            style={{ animationDelay: `${t.delay ?? i * 0.15}s` }}
            fill="none"
            stroke={t.color}
            strokeWidth={t.width ?? 16}
            strokeLinecap="butt"
            strokeLinejoin="round"
            opacity={0.9}
          />
        </g>
      ))}
      {children}
    </svg>
  )
}

/** A soft painted dot, for knots and faces where threads meet. */
export function Knot({ cx, cy, r = 14, color }: { cx: number; cy: number; r?: number; color: string }) {
  return <circle cx={cx} cy={cy} r={r} fill={color} opacity={0.9} />
}
