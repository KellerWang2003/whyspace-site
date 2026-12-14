// Moving-part positions and markup for the homepage hero (balloon + windmill sails), kept tiny and separate from
// vista.ts and landscape.ts so the homepage client bundle doesn't pull in ~50 KB of offline painting generators.
import { PIGMENT, rng } from "@/components/brand/hand"

type Pt = [number, number]

const f = (n: number) => n.toFixed(1)
const mixHex = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const A = p(a),
    B = p(b)
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("")
}

function ridge(w: number, h: number, at: number, amp: number, seed: number, lean = 0, n = 6): Pt[] {
  const r = rng(seed)
  const pts: Pt[] = []
  for (let i = 0; i <= n; i++) pts.push([-60 + ((w + 120) * i) / n, h * (at + lean * (i / n - 0.5) + (r() - 0.5) * amp)])
  return pts
}

function heightOn(pts: Pt[]) {
  const dense: Pt[] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[Math.min(i + 2, pts.length - 1)]
    const b: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    for (let s = 0; s < 20; s++) {
      const t = s / 20,
        u = 1 - t
      const k0 = u * u * u,
        k1 = 3 * u * u * t,
        k2 = 3 * u * t * t,
        k3 = t * t * t
      dense.push([k0 * p1[0] + k1 * b[0] + k2 * c[0] + k3 * p2[0], k0 * p1[1] + k1 * b[1] + k2 * c[1] + k3 * p2[1]])
    }
  }
  dense.push(pts[pts.length - 1])
  return (x: number) => {
    let i = 1
    while (i < dense.length - 1 && dense[i][0] < x) i++
    const a = dense[i - 1],
      b = dense[i]
    return a[1] + (b[1] - a[1]) * Math.min(Math.max((x - a[0]) / (b[0] - a[0] || 1), 0), 1)
  }
}

const WINDMILL_ROOF = mixHex("#5a3a2c", PIGMENT.forest, 0.3)

/** Where the moving parts go in vistaLow's picture: the balloon and the windmill's hub, with their sizes. */
export function vistaMarks(w: number, h: number, seed: number, hz: number, side = 0.2) {
  const u = Math.min(w * 0.6, h) * 0.05
  const land = h - hz
  const at = (hz + land * 0.23) / h
  const amp = (u * (0.5 + 2 * 0.25)) / h
  const y = heightOn(ridge(w, h, at, amp, seed * 5 + 2 * 13, amp * 0.8, 7))
  const size = u * 0.55
  const x = w * (1 - side * 0.55)
  const s = size * 1.1
  return { balloon: { x: w * 0.075, y: hz * 0.6, s: u * 0.45 }, hub: { x, y: y(x) + size * 0.3 - s * 1.55, s } }
}

/** The windmill's four sails around (0, 0), to turn. */
export function sailsMarkup(s: number) {
  let out = ""
  for (let k = 0; k < 4; k++) {
    const a = 0.4 + (k * Math.PI) / 2
    const c = Math.cos(a),
      n = Math.sin(a)
    const ex = c * s * 1.25,
      ey = n * s * 1.25
    const nx = -n * s * 0.16,
      ny = c * s * 0.16
    out += `<path d="M${f(c * s * 0.25)} ${f(n * s * 0.25)} L${f(ex)} ${f(ey)} L${f(ex + nx)} ${f(ey + ny)} L${f(c * s * 0.25 + nx)} ${f(n * s * 0.25 + ny)} Z" fill="${PIGMENT.paper}" opacity="0.9"/>`
    out += `<path d="M0 0 L${f(ex)} ${f(ey)}" stroke="${WINDMILL_ROOF}" stroke-width="${f(s * 0.06)}"/>`
  }
  return out + `<circle r="${f(s * 0.09)}" fill="${WINDMILL_ROOF}"/>`
}

/** The balloon around (0, 0). */
export function balloonMarkup(s: number) {
  const env = `M0 ${f(s * 0.95)} C${f(-s * 0.95)} ${f(s * 0.3)} ${f(-s * 0.8)} ${f(-s * 0.9)} 0 ${f(-s * 0.9)} C${f(s * 0.8)} ${f(-s * 0.9)} ${f(s * 0.95)} ${f(s * 0.3)} 0 ${f(s * 0.95)} Z`
  return (
    `<g><path d="${env}" fill="${PIGMENT.rose}" opacity="0.75"/>` +
    `<path d="M0 ${f(s * 0.95)} C${f(-s * 0.35)} ${f(s * 0.3)} ${f(-s * 0.3)} ${f(-s * 0.9)} 0 ${f(-s * 0.9)} C${f(s * 0.3)} ${f(-s * 0.9)} ${f(s * 0.35)} ${f(s * 0.3)} 0 ${f(s * 0.95)} Z" fill="${PIGMENT.apricot}" opacity="0.8"/>` +
    `<path d="M${f(-s * 0.2)} ${f(s * 0.92)} L${f(-s * 0.12)} ${f(s * 1.3)} M${f(s * 0.2)} ${f(s * 0.92)} L${f(s * 0.12)} ${f(s * 1.3)}" stroke="#5a4632" stroke-width="0.8" opacity="0.6"/>` +
    `<rect x="${f(-s * 0.14)}" y="${f(s * 1.3)}" width="${f(s * 0.28)}" height="${f(s * 0.2)}" fill="#7a5a3a" opacity="0.8"/></g>`
  )
}
