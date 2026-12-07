// The hero's painted landscape: (w, h) -> the SVG markup PaintedFill paints once into a picture.
// It's a composed picture, not a texture: a sky, a sun and a few ridges in the app's pigments, with the
// pigment strongest along each crest and thinning to mist at its foot, the way a wet wash dries.
import { PIGMENT, rng } from "@/components/brand/hand"

type Pt = [number, number]

// Two colors mixed, t of the way from a to b. (paint.tsx has one too, but that file is for the browser only.)
const mixHex = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const A = p(a),
    B = p(b)
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("")
}
const f = (n: number) => n.toFixed(1)

// A smooth line through points (Catmull-Rom as beziers).
export function smooth(pts: Pt[]) {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[Math.min(i + 2, pts.length - 1)]
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`
  }
  return d
}

// A ridge line across the field: a few broad swells, never jagged.
function ridge(w: number, h: number, at: number, amp: number, seed: number, lean = 0, n = 5): Pt[] {
  const r = rng(seed)
  const pts: Pt[] = []
  for (let i = 0; i <= n; i++) pts.push([-60 + ((w + 120) * i) / n, h * (at + lean * (i / n - 0.5) + (r() - 0.5) * amp)])
  return pts
}

// The brushes: a wobbling edge, a soft glow, paper grain, and pale blooms where water lifted the pigment.
const defs = (w: number, h: number, seed: number, extra = "") => `<defs>
<filter id="edge" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(Math.min(w, h) * 0.02)}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="0.5"/></filter>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${f(Math.min(w, h) * 0.05)}"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="${seed + 3}"/><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 -1.1 0.62"/></filter>
<filter id="pool" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0035 0.006" numOctaves="3" seed="${seed + 9}"/><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.6 -0.72"/></filter>
${extra}</defs>`

const finish = (w: number, h: number, pool = 0.5) =>
  `<rect width="${w}" height="${h}" filter="url(#pool)" opacity="${pool}"/><rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.5" style="mix-blend-mode:multiply"/>`

// One ridge, filled to the bottom, with a darker wet line along its crest (or `crest`, a line the moon lights).
function hill(id: string, pts: Pt[], w: number, h: number, color: string, mist: string, span: number, edge = 0.3, crest = mixHex(color, "#20301a", 0.35)) {
  const top = Math.min(...pts.map((p) => p[1]))
  const d = smooth(pts)
  return (
    `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(top)}" x2="0" y2="${f(top + span)}"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${mist}"/></linearGradient>` +
    `<g filter="url(#edge)"><path d="${d} L${w + 60} ${h + 60} L-60 ${h + 60} Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="${crest}" stroke-width="2" opacity="${edge}"/></g>`
  )
}

// The valley's ridges, far to near: where each crest sits, how much it swells, which way it leans, and how far
// down its pigment thins. The morning and the night share them, so the two pictures are one place.
const RIDGES: [number, number, number, number][] = [
  [0.3, 0.1, 0.1, 0.34],
  [0.42, 0.11, -0.12, 0.32],
  [0.56, 0.1, 0.1, 0.32],
  [0.72, 0.09, -0.1, 0.34],
  [0.9, 0.07, 0.06, 0.3],
]

// Morning in a valley: a warm sky, a low sun, sage ridges going blue with distance (Keller picked it, Dec 6).
// `low` is the same valley from further back, for the card that closes the page: the ridges keep to the bottom
// third and the sun is up in a corner, so the sky is clear for words.
export function valley(w: number, h: number, seed: number, low = false) {
  const sky0 = mixHex(PIGMENT.skyWash, PIGMENT.paper, 0.35),
    sky1 = mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.25),
    sky2 = mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.72)
  const mist = mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.55)
  const stops = low ? [0.5, 0.82] : [0.3, 0.5]
  let out = defs(w, h, seed, `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky0}"/><stop offset="${stops[0]}" stop-color="${sky1}"/><stop offset="${stops[1]}" stop-color="${sky2}"/></linearGradient>`)
  out += `<rect width="${w}" height="${h}" fill="url(#sky)"/>`
  // In the hero the sun sits where the app's window tops out, so it rises from behind the app.
  // On the closing card it's up in a corner, clear of the words: higher still when the card is tall and narrow.
  const narrow = low && w < h
  const sx = w * (narrow ? 0.8 : low ? 0.87 : 0.76),
    sy = h * (narrow ? 0.09 : low ? 0.24 : 0.2),
    sr = Math.min(w, h) * (low ? 0.085 : 0.11)
  out += `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr * 2.5)}" fill="${mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.5)}" opacity="0.55" filter="url(#soft)"/>`
  out += `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr)}" fill="${mixHex(PIGMENT.apricot, PIGMENT.paper, 0.18)}" filter="url(#edge)"/>`
  const colors = [
    mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.5),
    mixHex(mixHex(PIGMENT.leaf, PIGMENT.sky, 0.5), PIGMENT.skyWash, 0.4),
    mixHex(PIGMENT.leaf, PIGMENT.leafWash, 0.35),
    mixHex(PIGMENT.leaf, PIGMENT.leafWash, 0.12),
    mixHex(PIGMENT.leaf, PIGMENT.forest, 0.45),
  ]
  // From further back the same ridges are squeezed into the bottom of the picture.
  const squeeze = (v: number) => (low ? 0.66 + (v - 0.3) * 0.52 : v)
  const flat = low ? 0.5 : 1
  RIDGES.forEach(([at, amp, lean, span], i) => {
    const color = colors[i]
    out += hill("h" + i, ridge(w, h, squeeze(at), amp * flat, seed * 5 + i * 13, lean * flat), w, h, color, i < 4 ? mixHex(color, mist, 0.8) : mixHex(color, PIGMENT.leaf, 0.5), h * span * flat)
  })
  return out + finish(w, h)
}

// The same valley at night, for the scene where your Bobbin answers while you're asleep: the same ridges under a
// deep sky, a moon up in the corner and a few stars. Laid under the morning, the two are one place at two times.
const DEEP = "#1b2040"
export function valleyNight(w: number, h: number, seed: number) {
  const sky0 = mixHex(PIGMENT.lavender, DEEP, 0.9),
    sky1 = mixHex(PIGMENT.lavender, DEEP, 0.66),
    sky2 = mixHex(mixHex(PIGMENT.lavender, PIGMENT.rose, 0.25), DEEP, 0.32)
  let out = defs(w, h, seed, `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky0}"/><stop offset="0.3" stop-color="${sky1}"/><stop offset="0.52" stop-color="${sky2}"/></linearGradient>`)
  out += `<rect width="${w}" height="${h}" fill="url(#sky)"/>`
  // Stars, thinning toward the ridges.
  const r = rng(seed * 7 + 1)
  for (let i = 0; i < 54; i++) {
    const y = Math.pow(r(), 1.5) * h * 0.46
    out += `<circle cx="${f(r() * w)}" cy="${f(y)}" r="${(0.7 + r() * 1.1).toFixed(2)}" fill="${PIGMENT.paper}" opacity="${(0.3 + r() * 0.6).toFixed(2)}"/>`
  }
  const mx = w * 0.91,
    my = h * 0.17,
    mr = Math.min(w, h) * 0.058
  out += `<circle cx="${f(mx)}" cy="${f(my)}" r="${f(mr * 3.2)}" fill="${PIGMENT.lavenderWash}" opacity="0.26" filter="url(#soft)"/>`
  out += `<circle cx="${f(mx)}" cy="${f(my)}" r="${f(mr)}" fill="${mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.35)}" filter="url(#edge)"/>`
  const colors = [
    mixHex(mixHex(PIGMENT.lavender, PIGMENT.sky, 0.2), DEEP, 0.48),
    mixHex(mixHex(PIGMENT.sky, PIGMENT.lavender, 0.3), DEEP, 0.56),
    mixHex(PIGMENT.sky, DEEP, 0.68),
    mixHex(PIGMENT.leaf, DEEP, 0.78),
    mixHex(PIGMENT.forest, DEEP, 0.82),
  ]
  const mist = mixHex(sky2, DEEP, 0.3)
  RIDGES.forEach(([at, amp, lean, span], i) => {
    const color = colors[i]
    out += hill("h" + i, ridge(w, h, at, amp, seed * 5 + i * 13, lean), w, h, color, i < 4 ? mixHex(color, mist, 0.62) : mixHex(color, DEEP, 0.5), h * span, 0.35, mixHex(color, PIGMENT.lavenderWash, 0.45))
  })
  return out + finish(w, h, 0.14)
}
