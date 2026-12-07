// The hero's painted landscape: (w, h) -> the SVG markup PaintedFill paints once into a picture.
// It's a composed picture, not a texture: a sky, a sun and a few ridges in the app's pigments, with the
// pigment strongest along each crest and thinning to mist at its foot, the way a wet wash dries. What makes it a
// place is painted with the same brushes, smaller (Keller, Dec 7: more detail, so it feels made): stands of trees
// on the crests, fields along the slopes, grass in front, a few clouds and birds.
import { PIGMENT, rng } from "@/components/brand/hand"

type Pt = [number, number]
type Rand = () => number

// Two colors mixed, t of the way from a to b. (paint.tsx has one too, but that file is for the browser only.)
const mixHex = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const A = p(a),
    B = p(b)
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("")
}
const f = (n: number) => n.toFixed(1)

// The curves of a smooth line through points (Catmull-Rom as beziers): start, two handles, end.
function pieces(pts: Pt[]) {
  const out: [Pt, Pt, Pt, Pt][] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[Math.min(i + 2, pts.length - 1)]
    out.push([p1, [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6], p2])
  }
  return out
}

// A smooth line through points.
export function smooth(pts: Pt[]) {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (const [, a, b, p] of pieces(pts)) d += ` C${f(a[0])} ${f(a[1])} ${f(b[0])} ${f(b[1])} ${f(p[0])} ${f(p[1])}`
  return d
}

// How far down the smooth line through pts is at x, so things can stand on a crest.
export function heightOn(pts: Pt[]) {
  const dense: Pt[] = []
  for (const [a, b, c, d] of pieces(pts))
    for (let s = 0; s < 20; s++) {
      const t = s / 20,
        u = 1 - t
      const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]
      dense.push([k[0] * a[0] + k[1] * b[0] + k[2] * c[0] + k[3] * d[0], k[0] * a[1] + k[1] * b[1] + k[2] * c[1] + k[3] * d[1]])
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
// `inside` is painted on the ridge and kept within it (fields, grass, the wet band under the crest); `on` stands
// on it and may rise past the crest (trees). Both move with the ridge's wobbling edge, so nothing floats.
function hill(id: string, pts: Pt[], w: number, h: number, color: string, mist: string, span: number, edge = 0.3, crest = mixHex(color, "#20301a", 0.35), inside = "", on = "") {
  const top = Math.min(...pts.map((p) => p[1]))
  const d = smooth(pts)
  const shape = `${d} L${w + 60} ${h + 60} L-60 ${h + 60} Z`
  return (
    `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(top)}" x2="0" y2="${f(top + span)}"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${mist}"/></linearGradient>` +
    (inside ? `<clipPath id="k${id}"><path d="${shape}"/></clipPath>` : "") +
    `<g filter="url(#edge)"><path d="${shape}" fill="url(#${id})"/>` +
    (inside ? `<g clip-path="url(#k${id})">${inside}</g>` : "") +
    `<path d="${d}" fill="none" stroke="${crest}" stroke-width="2" opacity="${edge}"/>${on}</g>`
  )
}

// The details, each a few strokes of the same brushes. Light comes from the sun, on the right of the picture,
// so the shade side of a tree is its left.
export type Ink = { color: string; shade: string; light: string }

// A spruce: a spire in three tiers, its shade side a tone darker.
export function spruce(x: number, y: number, h: number, ink: Ink, r: Rand) {
  const w = h * (0.36 + r() * 0.1)
  const j = () => 1 + (r() - 0.5) * 0.16
  const side: Pt[] = [
    [w * 0.5, 0],
    [w * 0.17 * j(), h * 0.3],
    [w * 0.38 * j(), h * 0.33],
    [w * 0.11 * j(), h * 0.6],
    [w * 0.26 * j(), h * 0.63],
    [0, h],
  ]
  const L = side.map(([dx, dy]) => `${f(x - dx)} ${f(y - dy)}`)
  const R = side.map(([dx, dy]) => `${f(x + dx)} ${f(y - dy)}`).reverse()
  return (
    `<path d="M${L.join(" L")} L${R.join(" L")} Z" fill="${ink.color}"/>` +
    `<path d="M${L.join(" L")} L${f(x)} ${f(y)} Z" fill="${ink.shade}" opacity="0.5"/>`
  )
}

// A round tree: a crown of three dabs on a short trunk, lit on its sunny side.
export function roundTree(x: number, y: number, h: number, ink: Ink, r: Rand) {
  const c = h * (0.3 + r() * 0.05),
    cy = y - h + c
  return (
    `<path d="M${f(x)} ${f(y)} L${f(x)} ${f(y - h * 0.4)}" stroke="${ink.shade}" stroke-width="${f(Math.max(h * 0.07, 0.8))}" stroke-linecap="round"/>` +
    `<circle cx="${f(x - c * 0.5)}" cy="${f(cy + c * 0.4)}" r="${f(c * 0.78)}" fill="${ink.color}"/>` +
    `<circle cx="${f(x + c * 0.5)}" cy="${f(cy + c * 0.35)}" r="${f(c * 0.8)}" fill="${ink.color}"/>` +
    `<circle cx="${f(x)}" cy="${f(cy)}" r="${f(c)}" fill="${ink.color}"/>` +
    `<circle cx="${f(x - c * 0.35)}" cy="${f(cy + c * 0.45)}" r="${f(c * 0.72)}" fill="${ink.shade}" opacity="0.45"/>` +
    `<circle cx="${f(x + c * 0.32)}" cy="${f(cy - c * 0.28)}" r="${f(c * 0.48)}" fill="${ink.light}" opacity="0.4"/>`
  )
}

// A stand of trees on a slope: a clump packed close, tallest in the middle, spruces with a few round trees.
export function stand(cx: number, at: (x: number) => number, n: number, size: number, ink: Ink, r: Rand, round = 0.4) {
  const trees: [number, number, number, boolean][] = []
  for (let i = 0; i < n; i++) {
    const x = cx + (i - (n - 1) / 2) * size * 0.42 + (r() - 0.5) * size * 0.2
    const mid = 1 - Math.abs(i - (n - 1) / 2) / ((n + 1) / 2)
    trees.push([x, at(x) + size * (0.12 + r() * 0.16), size * (0.55 + mid * 0.5 + r() * 0.2), r() < round])
  }
  // The ones further down the slope are nearer, so they're painted last.
  trees.sort((a, b) => a[1] - b[1])
  return `<g filter="url(#twig)">${trees.map(([x, y, h, isRound]) => (isRound ? roundTree(x, y, h, ink, r) : spruce(x, y, h, ink, r))).join("")}</g>`
}

// A far line of woods along a crest: crowns run together into one soft band, thinning out at both ends.
export function woods(x0: number, x1: number, at: (x: number) => number, size: number, color: string, r: Rand) {
  let out = ""
  for (let x = x0; x < x1; x += size * (0.3 + r() * 0.3)) {
    const t = (x - x0) / (x1 - x0)
    const c = size * (0.25 + r() * 0.3) * (0.45 + 0.55 * Math.sin(Math.PI * t))
    out += `<circle cx="${f(x)}" cy="${f(at(x) - c * 0.2)}" r="${f(c)}"/>`
  }
  return `<g fill="${color}" opacity="0.6" filter="url(#twig)">${out}</g>`
}

// Grass in front: short strokes leaning in the wind, longer and darker toward the bottom of the picture.
export function grass(w: number, h: number, at: (x: number) => number, n: number, size: number, ink: Ink, r: Rand) {
  const bands = [
    { d: "", opacity: 0.22, width: 0.9, color: ink.color },
    { d: "", opacity: 0.38, width: 1.1, color: ink.shade },
    { d: "", opacity: 0.3, width: 1, color: ink.light },
  ]
  for (let i = 0; i < n; i++) {
    const x = r() * w
    const depth = Math.pow(r(), 0.6)
    const y = at(x) + (h - at(x)) * (0.12 + depth * 0.9)
    const len = size * (0.35 + depth * 0.75) * (0.6 + r() * 0.7)
    const lean = (r() - 0.3) * len * 0.45
    const band = r() < 0.18 ? bands[2] : depth > 0.55 ? bands[1] : bands[0]
    band.d += `M${f(x)} ${f(y)}q${f(lean * 0.25)} ${f(-len * 0.5)} ${f(lean)} ${f(-len)}`
  }
  return bands
    .map((b) => `<path d="${b.d}" fill="none" stroke="${b.color}" stroke-width="${b.width}" stroke-linecap="round" opacity="${b.opacity}"/>`)
    .join("")
}

// A wisp of cloud: a long thin streak of paper lifted out of the sky, lit warm from below.
export function wisp(cx: number, cy: number, len: number, r: Rand) {
  return (
    `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(len / 2)}" ry="${f(len * 0.035)}" fill="${PIGMENT.paper}" opacity="${(0.6 + r() * 0.25).toFixed(2)}" filter="url(#wisp)"/>` +
    `<ellipse cx="${f(cx + len * 0.05)}" cy="${f(cy + len * 0.03)}" rx="${f(len * 0.35)}" ry="${f(len * 0.018)}" fill="${PIGMENT.apricot}" opacity="0.2" filter="url(#wisp)"/>`
  )
}

// Birds far off: two small arcs each.
export function birds(at: Pt[], size: number, color: string) {
  const d = at.map(([x, y], i) => {
    const s = size * (0.8 + (i % 3) * 0.18)
    return `M${f(x - s)} ${f(y)}q${f(s * 0.5)} ${f(-s * 0.55)} ${f(s)} 0q${f(s * 0.5)} ${f(-s * 0.55)} ${f(s)} 0`
  })
  return `<path d="${d.join("")}" fill="none" stroke="${color}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>`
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

// Where the details go in each picture, far ridge to near, as fractions of the width: lines of woods [from, to] and
// stands of trees [where, how many]. In the hero the app's window covers the middle, so they gather at the sides
// and along the bottom; on the closing card they keep clear of the words.
type Places = { woods?: [number, number][]; stands?: [number, number][] }
const PLACES: Record<"hero" | "low", Places[]> = {
  hero: [
    { woods: [[-0.02, 0.12], [0.84, 1.02]] },
    { stands: [[0.04, 5], [0.95, 4]] },
    { stands: [[0.085, 4], [0.91, 7]] },
    { stands: [[0.3, 4], [0.7, 3]] },
    { stands: [[0.44, 3], [0.6, 2]] },
  ],
  low: [
    { woods: [[-0.02, 0.18], [0.58, 0.8]] },
    { stands: [[0.1, 5], [0.88, 6]] },
    { stands: [[0.34, 3], [0.62, 2]] },
    { stands: [[0.72, 7], [0.06, 3]] },
    { stands: [[0.24, 2]] },
  ],
}
// From further back (the closing card) the ridges sit in the bottom third, the nearest still wide enough for grass.
const LOW_AT = [0.66, 0.715, 0.775, 0.845, 0.925]

// Morning in a valley: a warm sky, a low sun, sage ridges going blue with distance (Keller picked it, Dec 6).
// `low` is the same valley from further back, for the card that closes the page: the ridges keep to the bottom
// third and the sun is up in a corner, so the sky is clear for words.
export function valley(w: number, h: number, seed: number, low = false) {
  const sky0 = mixHex(PIGMENT.skyWash, PIGMENT.paper, 0.35),
    sky1 = mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.25),
    sky2 = mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.72)
  const mist = mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.55)
  const stops = low ? [0.5, 0.82] : [0.3, 0.5]
  // The height of a near tree: everything else is sized from it.
  const u = Math.min(w, h) * (low ? 0.068 : 0.05)
  const brushes =
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky0}"/><stop offset="${stops[0]}" stop-color="${sky1}"/><stop offset="${stops[1]}" stop-color="${sky2}"/></linearGradient>` +
    `<filter id="twig" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="${seed + 5}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(Math.max(u * 0.12, 1.5))}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="0.35"/></filter>` +
    `<filter id="wet" x="-10%" y="-60%" width="120%" height="220%"><feGaussianBlur stdDeviation="${f(u * 0.16)}"/></filter>` +
    `<filter id="bloom" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${f(u * 0.9)}"/></filter>` +
    `<filter id="wisp" x="-30%" y="-150%" width="160%" height="400%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.08" numOctaves="3" seed="${seed + 7}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(Math.max(u * 0.4, 10))}"/><feGaussianBlur stdDeviation="${f(Math.max(u * 0.06, 2))}"/></filter>`
  let out = defs(w, h, seed, brushes)
  out += `<rect width="${w}" height="${h}" fill="url(#sky)"/>`
  // The sky wetter in places: blue gathering at the top, a breath of lavender.
  out += `<ellipse cx="${f(w * 0.18)}" cy="0" rx="${f(w * 0.5)}" ry="${f(h * (low ? 0.3 : 0.2))}" fill="${mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.72)}" opacity="0.35" filter="url(#soft)"/>`
  out += `<ellipse cx="${f(w * 0.55)}" cy="${f(h * 0.04)}" rx="${f(w * 0.28)}" ry="${f(h * 0.07)}" fill="${PIGMENT.lavenderWash}" opacity="0.5" filter="url(#soft)"/>`
  // In the hero the sun rises from behind the app window's top right corner (the window's right edge is at about
  // 0.875 of the card, and only a strip of sky shows over it). On the closing card it's up in a corner, clear of
  // the words: higher still when the card is tall and narrow.
  const narrow = low && w < h
  const sx = w * (narrow ? 0.8 : low ? 0.87 : 0.885),
    sy = h * (narrow ? 0.09 : low ? 0.24 : 0.085),
    sr = Math.min(w, h) * (low ? 0.085 : 0.075)
  const sun = mixHex(PIGMENT.apricot, PIGMENT.paper, 0.18)
  out += `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr * 2.6)}" fill="${mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.5)}" opacity="0.55" filter="url(#soft)"/>`
  out += `<g filter="url(#edge)"><circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr)}" fill="${sun}"/><circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr * 0.97)}" fill="none" stroke="${mixHex(PIGMENT.apricot, "#c0761c", 0.35)}" stroke-width="${f(sr * 0.07)}" opacity="0.4"/></g>`
  out += `<ellipse cx="${f(sx + sr * 0.25)}" cy="${f(sy + sr * 0.3)}" rx="${f(sr * 0.55)}" ry="${f(sr * 0.4)}" fill="${mixHex(PIGMENT.apricot, "#d98a2b", 0.4)}" opacity="0.2" filter="url(#wet)"/>`
  // A few wisps of cloud (one across the sun) and birds, kept out of the middle, where the words or the app sit:
  // in the hero that leaves the sides and the strip over the window.
  const r = rng(seed * 31 + 7)
  const wisps: [number, number, number][] = low
    ? [[0.86, 0.22, 0.2], [0.9, 0.3, 0.13], [0.14, 0.12, 0.2], [0.6, 0.06, 0.12]]
    : [[0.885, 0.095, 0.1], [0.95, 0.22, 0.06], [0.07, 0.07, 0.12], [0.32, 0.012, 0.12]]
  wisps.forEach(([x, y, len]) => (out += wisp(w * x, h * y, w * len, r)))
  const flock: Pt[] = (low ? [[0.71, 0.15], [0.735, 0.185], [0.752, 0.14], [0.69, 0.18]] : [[0.04, 0.14], [0.066, 0.175], [0.085, 0.13]]).map(([x, y]) => [w * x, h * y])
  out += birds(flock, Math.max(u * 0.13, 4), mixHex(PIGMENT.forest, PIGMENT.sky, 0.3))
  const colors = [
    mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.5),
    mixHex(mixHex(PIGMENT.leaf, PIGMENT.sky, 0.5), PIGMENT.skyWash, 0.4),
    mixHex(PIGMENT.leaf, PIGMENT.leafWash, 0.35),
    mixHex(PIGMENT.leaf, PIGMENT.leafWash, 0.12),
    mixHex(PIGMENT.leaf, PIGMENT.forest, 0.45),
  ]
  const flat = low ? 0.5 : 1
  const sizes = [0.3, 0.45, 0.65, 0.9, 1.25].map((k) => k * u)
  RIDGES.forEach(([at, amp, lean, span], i) => {
    const color = colors[i]
    const top = low ? LOW_AT[i] : at
    const pts = ridge(w, h, top, amp * flat, seed * 5 + i * 13, lean * flat)
    const y = heightOn(pts)
    const size = sizes[i]
    const deep = h * span * flat
    // Trees a tone deeper than their ridge; far ones go blue with it.
    const ink: Ink = {
      color: mixHex(color, PIGMENT.forest, 0.3 + i * 0.1),
      shade: mixHex(color, "#1c2a1c", 0.42 + i * 0.07),
      light: mixHex(color, PIGMENT.apricotWash, 0.4),
    }
    const place = PLACES[low ? "low" : "hero"][i]
    // The wash is uneven, as it is when it's wet: warmer toward the sun, cooler and deeper away from it.
    let inside = ""
    for (let k = 0; k < 4; k++) {
      const x = w * (k / 3) + (r() - 0.5) * w * 0.2
      const warm = x > w * 0.55
      const tint = warm ? mixHex(PIGMENT.apricot, color, 0.45) : k % 2 ? mixHex(PIGMENT.sky, color, 0.5) : mixHex(color, PIGMENT.forest, 0.5)
      inside += `<ellipse cx="${f(x)}" cy="${f(y(x) + deep * 0.35)}" rx="${f(w * (0.12 + r() * 0.08))}" ry="${f(deep * 0.3)}" fill="${tint}" opacity="${(warm ? 0.22 : 0.16).toFixed(2)}" filter="url(#bloom)"/>`
    }
    // A second, darker glaze from partway down, its own edge left hard where it dried: the hill's fold.
    if (i > 0) {
      const fold = ridge(w, h, top + span * flat * 0.32, amp * flat * 0.8, seed * 7 + i * 29, -lean * flat)
      const ft = Math.min(...fold.map((q) => q[1]))
      inside +=
        `<linearGradient id="g${i}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(ft)}" x2="0" y2="${f(ft + deep * 0.9)}"><stop offset="0" stop-color="${mixHex(color, "#1c2a1c", 0.3)}" stop-opacity="0.2"/><stop offset="1" stop-color="${mixHex(color, "#1c2a1c", 0.3)}" stop-opacity="0"/></linearGradient>` +
        `<path d="${smooth(fold)} L${w + 60} ${h + 60} L-60 ${h + 60} Z" fill="url(#g${i})"/>`
    }
    // The wet band under each crest, where the pigment settled as the wash dried.
    inside += `<path d="${smooth(pts)}" fill="none" stroke="${mixHex(color, "#20301a", 0.3)}" stroke-width="${f(size * 0.6)}" opacity="0.18" filter="url(#wet)"/>`
    if (i === RIDGES.length - 1)
      inside += grass(w, h, y, Math.round(w / (low ? 4 : 3.5)), u * 0.45, { color: mixHex(PIGMENT.leaf, PIGMENT.forest, 0.4), shade: mixHex(PIGMENT.forest, "#1c2a1c", 0.3), light: PIGMENT.leafWash }, r)
    let on = ""
    place.woods?.forEach(([x0, x1]) => (on += woods(w * x0, w * x1, y, size, ink.color, r)))
    place.stands?.forEach(([x, n]) => (on += stand(w * x, y, n, size, ink, r)))
    out += hill("h" + i, pts, w, h, color, i < 4 ? mixHex(color, mist, 0.8) : mixHex(color, PIGMENT.leaf, 0.5), deep, 0.3, undefined, inside, on)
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
