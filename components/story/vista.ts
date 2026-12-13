// The homepage hero's painting (Keller, Dec 13): the valley opened out to fill the whole hero, behind the words and
// the app, with the horizon low (his sketch: about three quarters down the first screen) and more of the place in
// it: a big sky with clouds and a sun, far peaks, a village with a church, a windmill and a barn, sheep, an orchard,
// a river coming out from under the app, and a near hill that runs out into the page. Same brushes and pigments as
// landscape.ts. The balloon and the windmill's sails are drawn apart (vistaMarks), so they can move.
import { PIGMENT, rng } from "@/components/brand/hand"
import { birds, grass, heightOn, smooth, stand, wisp, woods, type Ink } from "@/components/story/landscape"

export type Pt = [number, number]
export const mixHex = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const A = p(a),
    B = p(b)
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("")
}
export const f = (n: number) => n.toFixed(1)

export function ridge(w: number, h: number, at: number, amp: number, seed: number, lean = 0, n = 6): Pt[] {
  const r = rng(seed)
  const pts: Pt[] = []
  for (let i = 0; i <= n; i++) pts.push([-60 + ((w + 120) * i) / n, h * (at + lean * (i / n - 0.5) + (r() - 0.5) * amp)])
  return pts
}
function peaks(w: number, h: number, at: number, tall: number, seed: number, n = 9): Pt[] {
  const r = rng(seed)
  const pts: Pt[] = []
  for (let i = 0; i <= n * 2; i++) {
    const x = -60 + ((w + 120) * i) / (n * 2)
    const up = i % 2 === 1
    pts.push([x + (r() - 0.5) * (w / n) * 0.7, h * (at - (up ? tall * (0.25 + Math.pow(r(), 1.4) * 0.95) : tall * (0.05 + r() * 0.2)))])
  }
  return pts
}

export const brushes = (w: number, h: number, seed: number, u: number, extra: string) => `<defs>
<filter id="edge" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(Math.min(w, h) * 0.018)}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="0.5"/></filter>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${f(Math.min(w, h) * 0.05)}"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="${seed + 3}"/><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 -1.1 0.62"/></filter>
<filter id="pool" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0035 0.006" numOctaves="3" seed="${seed + 9}"/><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.6 -0.72"/></filter>
<filter id="twig" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="${seed + 5}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(Math.max(u * 0.12, 1.5))}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="0.35"/></filter>
<filter id="wet" x="-10%" y="-60%" width="120%" height="220%"><feGaussianBlur stdDeviation="${f(u * 0.16)}"/></filter>
<filter id="bloom" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${f(u * 0.9)}"/></filter>
<filter id="wisp" x="-30%" y="-150%" width="160%" height="400%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.08" numOctaves="3" seed="${seed + 7}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(Math.max(u * 0.4, 10))}"/><feGaussianBlur stdDeviation="${f(Math.max(u * 0.06, 2))}"/></filter>
<filter id="ripple" x="-5%" y="-50%" width="110%" height="200%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.09" numOctaves="2" seed="${seed + 11}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(Math.max(u * 0.5, 8))}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="0.6"/></filter>
${extra}</defs>`

export const finish = (w: number, h: number) =>
  `<rect width="${w}" height="${h}" filter="url(#pool)" opacity="0.45"/><rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.5" style="mix-blend-mode:multiply"/>`

export function hill(id: string, pts: Pt[], w: number, h: number, color: string, mist: string, span: number, inside = "", on = "", sharp = false) {
  const top = Math.min(...pts.map((p) => p[1]))
  const d = sharp ? `M${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join(" L")}` : smooth(pts)
  const shape = `${d} L${w + 60} ${h + 60} L-60 ${h + 60} Z`
  return (
    `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(top)}" x2="0" y2="${f(top + span)}"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${mist}"/></linearGradient>` +
    (inside ? `<clipPath id="k${id}"><path d="${shape}"/></clipPath>` : "") +
    `<g filter="url(#edge)"><path d="${shape}" fill="url(#${id})"/>` +
    (inside ? `<g clip-path="url(#k${id})">${inside}</g>` : "") +
    `<path d="${d}" fill="none" stroke="${mixHex(color, "#20301a", 0.35)}" stroke-width="2" opacity="0.3"/>${on}</g>`
  )
}

// A house: walls, a roof, a lit window. `barn` is wider and red-brown.
export function house(x: number, y: number, s: number, wall: string, roof: string, barn = false) {
  const w = s * (barn ? 1.7 : 1),
    hh = s * (barn ? 0.75 : 0.7)
  return (
    `<rect x="${f(x - w / 2)}" y="${f(y - hh)}" width="${f(w)}" height="${f(hh)}" fill="${wall}"/>` +
    `<path d="M${f(x - w / 2 - s * 0.1)} ${f(y - hh)} L${f(x - (barn ? w * 0.15 : 0))} ${f(y - hh - s * 0.5)} L${f(x + (barn ? w * 0.15 : 0))} ${f(y - hh - s * 0.5)} L${f(x + w / 2 + s * 0.1)} ${f(y - hh)} Z" fill="${roof}"/>` +
    `<rect x="${f(x + w * 0.12)}" y="${f(y - hh * 0.6)}" width="${f(s * 0.18)}" height="${f(s * 0.2)}" fill="${mixHex(PIGMENT.sky, wall, 0.4)}"/>`
  )
}

function church(x: number, y: number, s: number, wall: string, roof: string) {
  return (
    `<rect x="${f(x - s * 0.9)}" y="${f(y - s * 0.6)}" width="${f(s * 1.3)}" height="${f(s * 0.6)}" fill="${wall}"/>` +
    `<path d="M${f(x - s)} ${f(y - s * 0.6)} L${f(x - s * 0.55)} ${f(y - s * 0.95)} L${f(x + 0.4 * s)} ${f(y - s * 0.95)} L${f(x + 0.5 * s)} ${f(y - s * 0.6)} Z" fill="${roof}"/>` +
    `<rect x="${f(x + s * 0.4)}" y="${f(y - s * 1.3)}" width="${f(s * 0.42)}" height="${f(s * 1.3)}" fill="${wall}"/>` +
    `<path d="M${f(x + s * 0.36)} ${f(y - s * 1.3)} L${f(x + s * 0.61)} ${f(y - s * 2.3)} L${f(x + s * 0.86)} ${f(y - s * 1.3)} Z" fill="${roof}"/>`
  )
}

// A windmill: a tapered tower, a cap, four sails.
function windmill(x: number, y: number, s: number, wall: string, roof: string, sail: string, turn: number, noSails = false) {
  let sails = ""
  for (let k = 0; k < (noSails ? 0 : 4); k++) {
    const a = turn + (k * Math.PI) / 2
    const cx = x,
      cy = y - s * 1.55
    const ex = cx + Math.cos(a) * s * 1.25,
      ey = cy + Math.sin(a) * s * 1.25
    const nx = -Math.sin(a) * s * 0.16,
      ny = Math.cos(a) * s * 0.16
    sails += `<path d="M${f(cx + Math.cos(a) * s * 0.25)} ${f(cy + Math.sin(a) * s * 0.25)} L${f(ex)} ${f(ey)} L${f(ex + nx)} ${f(ey + ny)} L${f(cx + Math.cos(a) * s * 0.25 + nx)} ${f(cy + Math.sin(a) * s * 0.25 + ny)} Z" fill="${sail}" opacity="0.85"/>`
    sails += `<path d="M${f(cx)} ${f(cy)} L${f(ex)} ${f(ey)}" stroke="${roof}" stroke-width="${f(s * 0.06)}"/>`
  }
  return (
    `<path d="M${f(x - s * 0.42)} ${f(y)} L${f(x - s * 0.26)} ${f(y - s * 1.45)} L${f(x + s * 0.26)} ${f(y - s * 1.45)} L${f(x + s * 0.42)} ${f(y)} Z" fill="${wall}"/>` +
    `<path d="M${f(x - s * 0.32)} ${f(y - s * 1.45)} Q${f(x)} ${f(y - s * 1.85)} ${f(x + s * 0.32)} ${f(y - s * 1.45)} Z" fill="${roof}"/>` +
    `<rect x="${f(x - s * 0.08)}" y="${f(y - s * 0.4)}" width="${f(s * 0.16)}" height="${f(s * 0.4)}" fill="${roof}" opacity="0.6"/>` +
    sails
  )
}

// A puff of smoke rising from a chimney, leaning with the wind.
export function smoke(x: number, y: number, s: number) {
  let out = ""
  for (let k = 0; k < 4; k++) out += `<circle cx="${f(x + k * s * 0.35)}" cy="${f(y - k * s * 0.55)}" r="${f(s * (0.18 + k * 0.08))}" fill="${PIGMENT.paper}" opacity="${(0.55 - k * 0.11).toFixed(2)}"/>`
  return `<g filter="url(#wisp)">${out}</g>`
}

// A cloud: soft heaps of paper, shaded lavender underneath.
export function cloud(cx: number, cy: number, s: number, r: () => number) {
  let top = "",
    under = ""
  const n = 5 + Math.floor(r() * 3)
  for (let k = 0; k < n; k++) {
    const t = k / (n - 1) - 0.5
    const x = cx + t * s * 2.2 + (r() - 0.5) * s * 0.2
    const rr = s * (0.42 + (1 - Math.abs(t) * 1.6) * 0.38 + r() * 0.1)
    top += `<circle cx="${f(x)}" cy="${f(cy - rr * 0.35)}" r="${f(rr)}"/>`
  }
  under = `<ellipse cx="${f(cx)}" cy="${f(cy + s * 0.18)}" rx="${f(s * 1.3)}" ry="${f(s * 0.22)}" fill="${PIGMENT.lavenderWash}" opacity="0.9"/>`
  return `<g filter="url(#cloud)"><g fill="${PIGMENT.paper}" opacity="0.92">${top}</g>${under}<ellipse cx="${f(cx)}" cy="${f(cy + s * 0.1)}" rx="${f(s * 1.15)}" ry="${f(s * 0.12)}" fill="${mixHex(PIGMENT.lavender, PIGMENT.lavenderWash, 0.7)}" opacity="0.5"/></g>`
}

// A balloon far off: an envelope in stripes and a basket on lines.
export function balloon(x: number, y: number, s: number) {
  const env = `M${f(x)} ${f(y + s * 0.95)} C${f(x - s * 0.95)} ${f(y + s * 0.3)} ${f(x - s * 0.8)} ${f(y - s * 0.9)} ${f(x)} ${f(y - s * 0.9)} C${f(x + s * 0.8)} ${f(y - s * 0.9)} ${f(x + s * 0.95)} ${f(y + s * 0.3)} ${f(x)} ${f(y + s * 0.95)} Z`
  return (
    `<g filter="url(#twig)"><path d="${env}" fill="${PIGMENT.rose}" opacity="0.75"/>` +
    `<path d="M${f(x)} ${f(y + s * 0.95)} C${f(x - s * 0.35)} ${f(y + s * 0.3)} ${f(x - s * 0.3)} ${f(y - s * 0.9)} ${f(x)} ${f(y - s * 0.9)} C${f(x + s * 0.3)} ${f(y - s * 0.9)} ${f(x + s * 0.35)} ${f(y + s * 0.3)} ${f(x)} ${f(y + s * 0.95)} Z" fill="${PIGMENT.apricot}" opacity="0.8"/>` +
    `<path d="M${f(x - s * 0.2)} ${f(y + s * 0.92)} L${f(x - s * 0.12)} ${f(y + s * 1.3)} M${f(x + s * 0.2)} ${f(y + s * 0.92)} L${f(x + s * 0.12)} ${f(y + s * 1.3)}" stroke="#5a4632" stroke-width="0.8" opacity="0.6"/>` +
    `<rect x="${f(x - s * 0.14)}" y="${f(y + s * 1.3)}" width="${f(s * 0.28)}" height="${f(s * 0.2)}" fill="#7a5a3a" opacity="0.8"/></g>`
  )
}

// Haystacks: round domes, lit on the sunny side.
export function haystack(x: number, y: number, s: number) {
  return (
    `<path d="M${f(x - s)} ${f(y)} Q${f(x - s * 0.9)} ${f(y - s * 1.3)} ${f(x)} ${f(y - s * 1.25)} Q${f(x + s * 0.9)} ${f(y - s * 1.3)} ${f(x + s)} ${f(y)} Z" fill="${mixHex(PIGMENT.apricot, "#b88a3a", 0.35)}"/>` +
    `<path d="M${f(x)} ${f(y)} Q${f(x + s * 0.9)} ${f(y - s * 1.3)} ${f(x + s * 0.1)} ${f(y - s * 1.24)} Q${f(x + s * 0.3)} ${f(y - s * 0.6)} ${f(x)} ${f(y)} Z" fill="${PIGMENT.apricotWash}" opacity="0.5"/>`
  )
}

// Sheep: little paper clouds with dark faces.
function sheep(x: number, y: number, s: number, face: string) {
  return `<ellipse cx="${f(x)}" cy="${f(y - s * 0.5)}" rx="${f(s)}" ry="${f(s * 0.6)}" fill="${PIGMENT.paper}"/><circle cx="${f(x + s * 0.95)}" cy="${f(y - s * 0.6)}" r="${f(s * 0.28)}" fill="${face}"/>`
}

// A fence along a line: posts and two rails.
export function fence(x0: number, x1: number, at: (x: number) => number, s: number, color: string) {
  let posts = ""
  let rail = ""
  for (let x = x0; x <= x1; x += s * 1.4) posts += `M${f(x)} ${f(at(x))} l0 ${f(-s)}`
  for (const k of [0.35, 0.75]) {
    let d = ""
    for (let x = x0; x <= x1; x += s * 0.7) d += `${d ? "L" : "M"}${f(x)} ${f(at(x) - s * k)}`
    rail += `<path d="${d}" fill="none" stroke="${color}" stroke-width="${f(Math.max(s * 0.07, 0.8))}" opacity="0.7"/>`
  }
  return `<g filter="url(#twig)"><path d="${posts}" stroke="${color}" stroke-width="${f(Math.max(s * 0.1, 1))}" opacity="0.8"/>${rail}</g>`
}

/**
 * The whole hero as one place, with the horizon low (Keller's sketch, Dec 13): a big sky over the words, the land
 * starting `hz` px down, and the near hills below. `side` is how far in from each edge the app leaves the land
 * showing, as a fraction of the width: the details gather there and under the app.
 */
export function vistaLow(w: number, h: number, seed: number, hz: number, side = 0.2, live = false, near = 0) {
  const u = Math.min(w * 0.6, h) * 0.05
  const t = hz / h
  const sky0 = mixHex(PIGMENT.skyWash, PIGMENT.paper, 0.15),
    sky1 = mixHex(PIGMENT.skyWash, PIGMENT.paper, 0.55),
    sky2 = mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.15),
    sky3 = mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.72)
  const extra =
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky0}"/><stop offset="${f(t * 0.4)}" stop-color="${sky1}"/><stop offset="${(t * 0.8).toFixed(3)}" stop-color="${sky2}"/><stop offset="${t.toFixed(3)}" stop-color="${sky3}"/></linearGradient>` +
    `<filter id="cloud" x="-30%" y="-60%" width="160%" height="220%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="${seed + 13}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(u * 0.5)}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="${f(u * 0.08)}"/></filter>`
  let out = brushes(w, h, seed, u, extra)
  out += `<rect width="${w}" height="${h}" fill="url(#sky)"/>`
  out += `<ellipse cx="${f(w * 0.06)}" cy="0" rx="${f(w * 0.35)}" ry="${f(hz * 0.3)}" fill="${mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.65)}" opacity="0.32" filter="url(#soft)"/>`
  out += `<ellipse cx="${f(w * 0.96)}" cy="0" rx="${f(w * 0.3)}" ry="${f(hz * 0.25)}" fill="${mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.65)}" opacity="0.28" filter="url(#soft)"/>`
  out += `<ellipse cx="${f(w * 0.5)}" cy="${f(hz - u * 0.6)}" rx="${f(w * 0.5)}" ry="${f(u * 1.6)}" fill="${PIGMENT.lavenderWash}" opacity="0.55" filter="url(#soft)"/>`
  // The sun to the right of the words.
  const sx = w * 0.85,
    sy = hz * 0.36,
    sr = u * 1.15
  out += `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr * 2.8)}" fill="${mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.5)}" opacity="0.5" filter="url(#soft)"/>`
  out += `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr)}" fill="${mixHex(PIGMENT.apricot, PIGMENT.paper, 0.2)}" filter="url(#wet)"/>`
  const r = rng(seed * 31 + 7)
  // Clouds and wisps in the big sky, off the words.
  // A quiet sky (Keller, Dec 13): two clouds out by the edges and two thin wisps, so the words stay clear. The rest
  // are still drawn and left out (`keep` 0), so the random draws after them, and the land, come out as before.
  ;[[0.09, 0.17, 1.0, 1], [0.93, 0.66, 0.8, 1], [0.25, 0.6, 0.55, 0], [0.74, 0.12, 0.5, 0]].forEach(([x, y, s, keep]) => {
    const c = cloud(w * x, hz * y, u * 1.4 * s, r)
    if (keep) out += c
  })
  ;[[0.85, 0.37, 0.1, 0], [0.92, 0.3, 0.06, 1], [0.14, 0.42, 0.1, 1], [0.6, 0.05, 0.12, 0], [0.4, 0.78, 0.14, 0], [0.78, 0.82, 0.1, 0]].forEach(([x, y, l, keep]) => {
    const c = wisp(w * x, hz * y, w * l, r)
    if (keep) out += c
  })
  if (!live) out += balloon(w * 0.075, hz * 0.6, u * 0.45)
  out += birds([[0.16, 0.3], [0.18, 0.33], [0.195, 0.28], [0.9, 0.72], [0.915, 0.75]].map(([x, y]) => [w * x, hz * y] as Pt), Math.max(u * 0.13, 4), mixHex(PIGMENT.forest, PIGMENT.sky, 0.3))

  const mist = mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.5)
  // Far mountains just over the horizon, faint.
  const mcol = mixHex(mixHex(PIGMENT.sky, PIGMENT.lavender, 0.4), PIGMENT.paper, 0.45)
  out += hill("m0", peaks(w, h, t + 0.003, (u * 2.4) / h, seed * 3, 9), w, h, mcol, mixHex(mcol, mist, 0.9), u * 3, "", "", true)

  const land = h - hz
  const AT = [0, 0.1, 0.23, 0.4, 0.6, 0.82].map((k) => (hz + land * k) / h)
  const cols = [
    mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.4),
    mixHex(mixHex(PIGMENT.leaf, PIGMENT.sky, 0.55), PIGMENT.skyWash, 0.3),
    mixHex(mixHex(PIGMENT.leaf, PIGMENT.sky, 0.25), PIGMENT.leafWash, 0.3),
    mixHex(PIGMENT.leaf, PIGMENT.leafWash, 0.3),
    mixHex(PIGMENT.leaf, PIGMENT.leafWash, 0.1),
    mixHex(PIGMENT.leaf, PIGMENT.forest, 0.38),
  ]
  const L = (k: number) => w * side * k // a place in the left strip
  const R = (k: number) => w * (1 - side * k) // the same in the right strip
  AT.forEach((at, i) => {
    const color = cols[i]
    const amp = (i === 0 ? u * 0.25 : u * (0.5 + i * 0.25)) / h
    const pts = ridge(w, h, at, amp, seed * 5 + i * 13, (i % 2 ? -1 : 1) * amp * 0.8, 7)
    const y = heightOn(pts)
    const size = u * [0.28, 0.4, 0.55, 0.72, 0.95, 1.3][i]
    const deep = land * 0.3
    const ink: Ink = { color: mixHex(color, PIGMENT.forest, 0.32 + i * 0.08), shade: mixHex(color, "#1c2a1c", 0.42 + i * 0.06), light: mixHex(color, PIGMENT.apricotWash, 0.4) }
    let inside = ""
    for (let k = 0; k < 5; k++) {
      const x = w * (k / 4) + (r() - 0.5) * w * 0.15
      const warm = x > w * 0.6
      inside += `<ellipse cx="${f(x)}" cy="${f(y(x) + deep * 0.3)}" rx="${f(w * (0.1 + r() * 0.06))}" ry="${f(deep * 0.25)}" fill="${warm ? mixHex(PIGMENT.apricot, color, 0.45) : mixHex(PIGMENT.sky, color, 0.5)}" opacity="${warm ? 0.2 : 0.14}" filter="url(#bloom)"/>`
    }
    let on = ""
    // Patchwork fields with hedgerows between them, on the middle hills.
    if (i >= 1 && i <= 4) {
      const fy = (x: number) => y(x) + size * 1.1
      const tints = [PIGMENT.apricot, mixHex(PIGMENT.leaf, PIGMENT.apricot, 0.5), PIGMENT.leafWash, mixHex(PIGMENT.leaf, PIGMENT.forest, 0.2)]
      for (const strip of [L, R]) {
        for (let k = 0; k < 3; k++) {
          const x = strip(0.2 + k * 0.32)
          inside += `<ellipse cx="${f(x)}" cy="${f(fy(x))}" rx="${f(w * side * 0.17)}" ry="${f(size * 0.55)}" fill="${tints[(i + k) % 4]}" opacity="0.35" filter="url(#wet)"/>`
        }
      }
    }
    inside += `<path d="${smooth(pts)}" fill="none" stroke="${mixHex(color, "#20301a", 0.3)}" stroke-width="${f(size * 0.6)}" opacity="0.16" filter="url(#wet)"/>`
    if (i === 0) {
      // A line of woods all along the horizon, and a lake catching the light on the right.
      on += woods(-20, w + 20, y, size * 1.4, ink.color, r)
      inside += `<ellipse cx="${f(R(0.55))}" cy="${f(y(R(0.55)) + size * 1.6)}" rx="${f(w * side * 0.4)}" ry="${f(size * 0.55)}" fill="${mixHex(PIGMENT.sky, PIGMENT.paper, 0.35)}" opacity="0.85" filter="url(#ripple)"/>`
    }
    if (i === 1) {
      on += stand(L(0.15), y, 4, size, ink, r) + stand(R(0.9), y, 5, size, ink, r)
    }
    if (i === 2) {
      // The village on the left, smoke from its chimneys; the windmill on the right.
      const wall = mixHex(PIGMENT.paper, PIGMENT.apricotWash, 0.55),
        roof = mixHex(PIGMENT.rose, "#6b3a2a", 0.5)
      let v = church(L(0.42), y(L(0.42)) + size * 0.3, size * 0.9, wall, mixHex("#4a3f52", roof, 0.3))
      ;[0.18, 0.28, 0.58, 0.7].forEach((k, j) => {
        const x = L(k)
        v += house(x, y(x) + size * 0.35, size * (0.5 + (j % 2) * 0.12), wall, roof)
      })
      on += `<g filter="url(#twig)">${v}</g>` + smoke(L(0.2), y(L(0.2)) - size * 0.6, size) + smoke(L(0.6), y(L(0.6)) - size * 0.55, size * 0.8)
      on += stand(L(0.85), y, 3, size, ink, r)
      on += `<g filter="url(#twig)">${windmill(R(0.55), y(R(0.55)) + size * 0.3, size * 1.1, wall, mixHex("#5a3a2c", PIGMENT.forest, 0.3), PIGMENT.paper, 0.4, live)}</g>`
      on += stand(R(0.2), y, 3, size, ink, r)
    }
    if (i === 3) {
      // A road winding up to the village, haystacks in a cut field, the barn on the right with its fence.
      const road = `M${f(L(1.1))} ${f(y(L(1.1)) + size * 2.4)} C${f(L(0.8))} ${f(y(L(0.8)) + size * 0.6)} ${f(L(0.55))} ${f(y(L(0.5)) + size * 1.4)} ${f(L(0.38))} ${f(y(L(0.38)) - size * 0.2)}`
      inside += `<path d="${road}" fill="none" stroke="${mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.4)}" stroke-width="${f(size * 0.35)}" stroke-linecap="round" opacity="0.9" filter="url(#twig)"/>`
      on += `<g filter="url(#twig)">${[0.15, 0.27, 0.36].map((k) => haystack(L(k), y(L(k)) + size * 1.3, size * 0.3)).join("")}</g>`
      on += `<g filter="url(#twig)">${house(R(0.65), y(R(0.65)) + size * 0.5, size * 0.6, mixHex(PIGMENT.rose, "#7a3b2c", 0.5), mixHex("#5a3a2c", PIGMENT.forest, 0.3), true)}</g>`
      on += fence(R(0.95), R(0.2), (x) => y(x) + size * 1.5, size * 0.45, mixHex("#6b5038", PIGMENT.forest, 0.2))
      on += stand(R(0.12), y, 4, size, ink, r)
    }
    if (i === 4) {
      // Sheep grazing on the right, an orchard on the left, the river coming out from under the app.
      const face = "#3a3530"
      let flock = ""
      ;[[0.75, 1.2], [0.62, 1.6], [0.5, 1.1], [0.42, 1.8], [0.3, 1.3]].forEach(([k, d]) => (flock += sheep(R(k), y(R(k)) + size * d, size * 0.3, face)))
      on += `<g filter="url(#twig)">${flock}</g>`
      for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) on += `<g filter="url(#twig)">${roundTreeSmall(L(0.2 + k * 0.22 + j * 0.05), y(L(0.2 + k * 0.22)) + size * (0.6 + j * 0.55), size * 0.6, ink)}</g>`
      const mid = w * 0.5
      inside += `<path d="M${f(mid - u * 0.6)} ${f(y(mid))} C${f(mid - u * 3)} ${f(y(mid) + deep * 0.3)} ${f(mid + u * 2)} ${f(y(mid) + deep * 0.55)} ${f(mid - u * 4)} ${f(h + 20)} L${f(mid - u * 1.6)} ${f(h + 20)} C${f(mid + u * 3.6)} ${f(y(mid) + deep * 0.55)} ${f(mid - u * 1.2)} ${f(y(mid) + deep * 0.3)} ${f(mid + u * 0.6)} ${f(y(mid))} Z" fill="${mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.45)}" opacity="0.75" filter="url(#edge)"/>`
    }
    if (i === 5) {
      // Wildflowers in the grass, big trees at the corners.
      inside += grass(w, h, y, Math.round(w / 3), u * 0.55, { color: mixHex(PIGMENT.leaf, PIGMENT.forest, 0.4), shade: mixHex(PIGMENT.forest, "#1c2a1c", 0.3), light: PIGMENT.leafWash }, r)
      let flowers = ""
      const pig = [PIGMENT.rose, PIGMENT.apricot, PIGMENT.lavender, PIGMENT.paper]
      for (let k = 0; k < Math.round(w / 4); k++) {
        const x = r() * w
        const fy = y(x) + (h - y(x)) * Math.pow(r(), 0.8)
        flowers += `<circle cx="${f(x)}" cy="${f(fy)}" r="${f(u * (0.05 + r() * 0.06))}" fill="${pig[k % 4]}" opacity="${(0.5 + r() * 0.4).toFixed(2)}"/>`
      }
      inside += `<g filter="url(#twig)">${flowers}</g>`
      on += stand(w * 0.03, y, 4, size * 1.3, ink, r) + stand(w * 0.97, y, 3, size * 1.2, ink, r)
    }
    out += hill("h" + i, pts, w, h, color, i < 5 ? mixHex(color, mist, 0.6) : mixHex(color, PIGMENT.leaf, 0.5), deep, inside, on)
  })
  if (near) out += nearHill(w, h, near, u, r)
  return out + finish(w, h)
}

/** The nearest hill, painted with the same brushes as the rest: its crest a fresh sunlit green with grass and
 * flowers, its body thinning as it comes forward until it's only paper at the bottom of the hero, like a wash that
 * ran out of pigment. `near` is how high its crest stands above the bottom, in pixels. */
function nearHill(w: number, h: number, near: number, u: number, r: () => number) {
  const top = h - near
  const crest = (x: number) => top + near * (0.1 + 0.12 * (1 - Math.cos((x / w) * Math.PI * 2)) * 0.5 + 0.06 * Math.sin((x / w) * Math.PI * 3.1 + 1.3))
  const pts: Pt[] = []
  for (let i = 0; i <= 20; i++) {
    const x = -40 + ((w + 80) * i) / 20
    pts.push([x, crest(x)])
  }
  const d = smooth(pts)
  const shape = `${d} L${w + 60} ${h + 60} L-60 ${h + 60} Z`
  // sunlit: lighter and warmer than the meadow behind it, so its crest stands out against that darker green
  const green = mixHex(mixHex(PIGMENT.leaf, PIGMENT.apricot, 0.25), PIGMENT.leafWash, 0.38)
  const pale = mixHex(PIGMENT.leafWash, PIGMENT.paper, 0.35)
  // tufts of grass along the crest, in the meadow's own greens
  const blade = [mixHex(PIGMENT.leaf, PIGMENT.forest, 0.25), mixHex(PIGMENT.leaf, PIGMENT.apricot, 0.2), mixHex(PIGMENT.forest, PIGMENT.leaf, 0.3)]
  let blades = ""
  for (let x = -10; x < w + 10; x += 2.5 + r() * 4.5) {
    const y = crest(x) + 2 + r() * 6
    const n = r() < 0.3 ? 3 + Math.floor(r() * 3) : 1
    for (let k = 0; k < n; k++) {
      const tall = u * (0.15 + Math.pow(r(), 1.6) * 0.55)
      const lean = (r() - 0.5) * tall * 0.9
      const bx = x + (r() - 0.5) * 4
      blades += `<path d="M${f(bx - 1.1)} ${f(y)} Q${f(bx + lean * 0.4)} ${f(y - tall * 0.6)} ${f(bx + lean)} ${f(y - tall)} Q${f(bx + lean * 0.3 + 1)} ${f(y - tall * 0.5)} ${f(bx + 1.3)} ${f(y)} Z" fill="${blade[Math.floor(r() * 3)]}" opacity="${(0.45 + r() * 0.4).toFixed(2)}"/>`
    }
  }
  // and a few finer blades lower down, thinning out with the colour
  for (let k = 0; k < w / 6; k++) {
    const x = r() * w
    const y = crest(x) + near * 0.35 * Math.pow(r(), 1.8)
    const tall = u * (0.12 + r() * 0.25)
    blades += `<path d="M${f(x)} ${f(y)} q${f(tall * 0.1)} ${f(-tall * 0.5)} ${f((r() - 0.4) * tall * 0.4)} ${f(-tall)}" stroke="${blade[k % 3]}" stroke-width="1" fill="none" opacity="${(0.25 + r() * 0.25).toFixed(2)}"/>`
  }
  let flowers = ""
  const pig = [PIGMENT.rose, PIGMENT.apricot, PIGMENT.lavender, PIGMENT.paper, PIGMENT.rose]
  for (let k = 0; k < Math.round(w / 9); k++) {
    const x = r() * w
    const fy = crest(x) + near * 0.32 * Math.pow(r(), 1.4)
    flowers += `<circle cx="${f(x)}" cy="${f(fy)}" r="${f(u * (0.05 + r() * 0.06))}" fill="${pig[k % 5]}" opacity="${(0.55 + r() * 0.35).toFixed(2)}"/>`
  }
  // paper blooms where the wash runs dry: soft uneven tongues of paper reaching up into the green
  let dry = ""
  for (let k = 0; k < 16; k++) {
    const x = (k + r() * 0.8) * (w / 15)
    dry += `<ellipse cx="${f(x)}" cy="${f(h - near * (0.12 + r() * 0.16))}" rx="${f(w * (0.04 + r() * 0.05))}" ry="${f(near * (0.12 + r() * 0.14))}" fill="${PIGMENT.paper}" opacity="${(0.55 + r() * 0.4).toFixed(2)}"/>`
  }
  return (
    `<defs><linearGradient id="nh" gradientUnits="userSpaceOnUse" x1="0" y1="${f(top)}" x2="0" y2="${f(h)}">` +
    `<stop offset="0.05" stop-color="${green}"/><stop offset="0.38" stop-color="${mixHex(green, pale, 0.35)}"/><stop offset="0.68" stop-color="${pale}"/><stop offset="0.9" stop-color="${PIGMENT.paper}"/></linearGradient>` +
    `<clipPath id="knh"><path d="${shape}"/></clipPath></defs>` +
    `<path d="${d.replace(/^M/, "M")} " fill="none" stroke="${mixHex(PIGMENT.forest, PIGMENT.leaf, 0.4)}" stroke-width="${f(u * 1.3)}" opacity="0.4" transform="translate(0 ${f(-u * 0.25)})" filter="url(#wet)"/>` +
    `<g filter="url(#edge)"><path d="${shape}" fill="url(#nh)"/>` +
    `<g clip-path="url(#knh)">` +
    `<g filter="url(#bloom)">${dry}</g>` +
    `<rect x="-20" y="${f(h - near * 0.1)}" width="${w + 40}" height="${f(near * 0.2)}" fill="${PIGMENT.paper}"/>` +
    `</g>` +
    `<path d="${d}" fill="none" stroke="${mixHex(green, "#20301a", 0.4)}" stroke-width="2.4" opacity="0.4"/></g>` +
    `<g filter="url(#twig)">${blades}</g><g clip-path="url(#knh)"><g filter="url(#twig)">${flowers}</g></g>`
  )
}

// A small round fruit tree for the orchard rows.
export function roundTreeSmall(x: number, y: number, s: number, ink: Ink) {
  return (
    `<path d="M${f(x)} ${f(y)} L${f(x)} ${f(y - s * 0.45)}" stroke="${ink.shade}" stroke-width="${f(Math.max(s * 0.08, 0.8))}"/>` +
    `<circle cx="${f(x)}" cy="${f(y - s * 0.75)}" r="${f(s * 0.38)}" fill="${ink.color}"/>` +
    `<circle cx="${f(x + s * 0.12)}" cy="${f(y - s * 0.85)}" r="${f(s * 0.18)}" fill="${ink.light}" opacity="0.4"/>`
  )
}

const WINDMILL_ROOF = mixHex("#5a3a2c", PIGMENT.forest, 0.3)

/** Where the moving parts go in vistaLow's picture (drawn live over it, so they can move): the balloon and the
    windmill's hub, with their sizes. */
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
  return balloon(0, 0, s).replace('<g filter="url(#twig)">', "<g>")
}
