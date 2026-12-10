// More painted places for the homepage, so the valley isn't the only one (Keller, Dec 9): (w, h) -> the SVG markup
// PaintedFill paints once into a picture. Same brushes and pigments as landscape.ts: a wash strongest along each
// crest and thinning to mist, a wobbling edge, paper grain, and the details painted small.
import { PIGMENT, rng } from "@/components/brand/hand"
import { birds, grass, heightOn, smooth, stand, wisp, type Ink } from "@/components/story/landscape"

type Pt = [number, number]

const mixHex = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const A = p(a),
    B = p(b)
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("")
}
const f = (n: number) => n.toFixed(1)
const DEEP = "#1b2040"

function ridge(w: number, h: number, at: number, amp: number, seed: number, lean = 0, n = 5): Pt[] {
  const r = rng(seed)
  const pts: Pt[] = []
  for (let i = 0; i <= n; i++) pts.push([-60 + ((w + 120) * i) / n, h * (at + lean * (i / n - 0.5) + (r() - 0.5) * amp)])
  return pts
}

// Peaks: a ridge with points, softened just enough to stay painted.
function peaks(w: number, h: number, at: number, tall: number, seed: number, n = 7): Pt[] {
  const r = rng(seed)
  const pts: Pt[] = []
  for (let i = 0; i <= n * 2; i++) {
    const x = -60 + ((w + 120) * i) / (n * 2)
    const up = i % 2 === 1
    pts.push([x + (r() - 0.5) * (w / n) * 0.45, h * (at - (up ? tall * (0.5 + r() * 0.6) : tall * r() * 0.15))])
  }
  return pts
}

const brushes = (w: number, h: number, seed: number, u: number, sky: string) => `<defs>
<filter id="edge" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(Math.min(w, h) * 0.02)}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="0.5"/></filter>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${f(Math.min(w, h) * 0.05)}"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="${seed + 3}"/><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 -1.1 0.62"/></filter>
<filter id="pool" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0035 0.006" numOctaves="3" seed="${seed + 9}"/><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.6 -0.72"/></filter>
<filter id="twig" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="${seed + 5}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(Math.max(u * 0.12, 1.5))}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="0.35"/></filter>
<filter id="wet" x="-10%" y="-60%" width="120%" height="220%"><feGaussianBlur stdDeviation="${f(u * 0.16)}"/></filter>
<filter id="bloom" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${f(u * 0.9)}"/></filter>
<filter id="wisp" x="-30%" y="-150%" width="160%" height="400%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.08" numOctaves="3" seed="${seed + 7}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(Math.max(u * 0.4, 10))}"/><feGaussianBlur stdDeviation="${f(Math.max(u * 0.06, 2))}"/></filter>
<filter id="ripple" x="-5%" y="-50%" width="110%" height="200%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.09" numOctaves="2" seed="${seed + 11}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(Math.max(u * 0.5, 8))}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="0.6"/></filter>
${sky}</defs>`

const finish = (w: number, h: number, pool = 0.5) =>
  `<rect width="${w}" height="${h}" filter="url(#pool)" opacity="${pool}"/><rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.5" style="mix-blend-mode:multiply"/>`

function hill(id: string, pts: Pt[], w: number, h: number, color: string, mist: string, span: number, edge = 0.3, crest = mixHex(color, "#20301a", 0.35), inside = "", on = "", sharp = false) {
  const top = Math.min(...pts.map((p) => p[1]))
  const d = sharp ? `M${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join(" L")}` : smooth(pts)
  const shape = `${d} L${w + 60} ${h + 60} L-60 ${h + 60} Z`
  return (
    `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(top)}" x2="0" y2="${f(top + span)}"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${mist}"/></linearGradient>` +
    (inside ? `<clipPath id="k${id}"><path d="${shape}"/></clipPath>` : "") +
    `<g filter="url(#edge)"><path d="${shape}" fill="url(#${id})"/>` +
    (inside ? `<g clip-path="url(#k${id})">${inside}</g>` : "") +
    `<path d="${d}" fill="none" stroke="${crest}" stroke-width="2" opacity="${edge}"/>${on}</g>`
  )
}

function sun(x: number, y: number, r: number) {
  return (
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 2.6)}" fill="${mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.5)}" opacity="0.55" filter="url(#soft)"/>` +
    `<g filter="url(#edge)"><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${mixHex(PIGMENT.apricot, PIGMENT.paper, 0.18)}"/></g>`
  )
}
function moon(x: number, y: number, r: number) {
  return (
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 3.2)}" fill="${PIGMENT.lavenderWash}" opacity="0.26" filter="url(#soft)"/>` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.35)}" filter="url(#edge)"/>`
  )
}
function stars(w: number, h: number, n: number, down: number, seed: number) {
  const r = rng(seed)
  let out = ""
  for (let i = 0; i < n; i++)
    out += `<circle cx="${f(r() * w)}" cy="${f(Math.pow(r(), 1.5) * h * down)}" r="${(0.7 + r() * 1.1).toFixed(2)}" fill="${PIGMENT.paper}" opacity="${(0.3 + r() * 0.6).toFixed(2)}"/>`
  return out
}
const morningSky = (low = false) => {
  const sky0 = mixHex(PIGMENT.skyWash, PIGMENT.paper, 0.35),
    sky1 = mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.25),
    sky2 = mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.72)
  const s = low ? [0.5, 0.75] : [0.3, 0.55]
  return `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky0}"/><stop offset="${s[0]}" stop-color="${sky1}"/><stop offset="${s[1]}" stop-color="${sky2}"/></linearGradient>`
}
const nightSky = () => {
  const sky0 = mixHex(PIGMENT.lavender, DEEP, 0.9),
    sky1 = mixHex(PIGMENT.lavender, DEEP, 0.66),
    sky2 = mixHex(mixHex(PIGMENT.lavender, PIGMENT.rose, 0.25), DEEP, 0.32)
  return `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky0}"/><stop offset="0.32" stop-color="${sky1}"/><stop offset="0.6" stop-color="${sky2}"/></linearGradient>`
}

// Still water from `top` down: a wash darker toward the shore, streaks of paper where it catches the light, and
// a glint under the sun or the moon at `glintX`.
function water(w: number, h: number, top: number, bottom: number, color: string, glintX: number, glint: string, seed: number, night = false) {
  const r = rng(seed)
  const out =
    `<linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mixHex(color, PIGMENT.paper, night ? 0.1 : 0.35)}"/><stop offset="1" stop-color="${color}"/></linearGradient>` +
    `<rect x="-20" y="${f(top)}" width="${w + 40}" height="${f(bottom - top)}" fill="url(#water)" filter="url(#edge)"/>`
  let streaks = ""
  for (let i = 0; i < 26; i++) {
    const y = top + Math.pow(r(), 1.3) * (bottom - top)
    const len = w * (0.04 + r() * 0.14)
    streaks += `<ellipse cx="${f(r() * w)}" cy="${f(y)}" rx="${f(len / 2)}" ry="${f(0.8 + r())}" fill="${PIGMENT.paper}" opacity="${((night ? 0.08 : 0.25) + r() * 0.2).toFixed(2)}"/>`
  }
  let glints = ""
  for (let i = 0; i < 16; i++) {
    const y = top + 4 + (i / 16) * (bottom - top) * 0.9
    const len = w * (0.03 + (i / 16) * 0.05) * (0.6 + r() * 0.8)
    glints += `<ellipse cx="${f(glintX + (r() - 0.5) * len)}" cy="${f(y)}" rx="${f(len / 2)}" ry="${f(1 + r() * 1.4)}" fill="${glint}" opacity="${(0.4 + r() * 0.4).toFixed(2)}"/>`
  }
  return out + `<g filter="url(#ripple)">${streaks}${glints}</g>`
}

// A row of houses along a street: gabled roofs and flat ones, chimneys, windows. At night some windows are lit.
function rooftops(w: number, h: number, base: number, u: number, seed: number, night: boolean, color: string) {
  const r = rng(seed)
  let out = `<g filter="url(#twig)">`
  let x = -20
  while (x < w + 20) {
    const bw = u * (2.2 + r() * 2.4)
    const bh = u * (2 + r() * 3.2)
    const top = base - bh
    const tone = mixHex(color, night ? DEEP : PIGMENT.paper, r() * 0.25)
    const roof = mixHex(color, night ? "#0d1022" : PIGMENT.rose, night ? 0.4 : 0.25 + r() * 0.2)
    const gable = r() < 0.6
    out += `<rect x="${f(x)}" y="${f(top)}" width="${f(bw)}" height="${f(bh + u)}" fill="${tone}"/>`
    if (gable) out += `<path d="M${f(x - u * 0.15)} ${f(top)} L${f(x + bw / 2)} ${f(top - bw * 0.42)} L${f(x + bw + u * 0.15)} ${f(top)} Z" fill="${roof}"/>`
    else out += `<rect x="${f(x - u * 0.1)}" y="${f(top - u * 0.25)}" width="${f(bw + u * 0.2)}" height="${f(u * 0.3)}" fill="${roof}"/>`
    if (r() < 0.5) out += `<rect x="${f(x + bw * (0.2 + r() * 0.5))}" y="${f(top - bw * (gable ? 0.42 : 0) * 0.6 - u * 0.7)}" width="${f(u * 0.35)}" height="${f(u * 0.9)}" fill="${roof}"/>`
    // Windows in a grid.
    const cols = Math.max(1, Math.floor(bw / (u * 0.9)))
    const rows = Math.max(1, Math.floor(bh / (u * 1.1)))
    for (let c = 0; c < cols; c++)
      for (let k = 0; k < rows; k++) {
        const wx = x + (bw / cols) * (c + 0.5) - u * 0.18
        const wy = top + u * 0.45 + k * u * 1.1
        const lit = night && r() < 0.28
        out += `<rect x="${f(wx)}" y="${f(wy)}" width="${f(u * 0.36)}" height="${f(u * 0.5)}" fill="${lit ? mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.4) : mixHex(tone, night ? "#0d1022" : PIGMENT.sky, night ? 0.35 : 0.35)}" opacity="${lit ? 0.95 : 0.6}"/>`
        if (lit) out += `<circle cx="${f(wx + u * 0.18)}" cy="${f(wy + u * 0.25)}" r="${f(u * 0.9)}" fill="${PIGMENT.apricot}" opacity="0.12" filter="url(#wet)"/>`
      }
    x += bw + u * (0.05 + r() * 0.3)
  }
  return out + `</g>`
}

// ---------------------------------------------------------------- the Bobbin card: one place, morning and night

/** A town's rooftops above a river: morning (`night` false) or midnight with a few windows still lit. */
export function town(w: number, h: number, seed: number, night: boolean) {
  const u = Math.min(w, h) * 0.05
  let out = brushes(w, h, seed, u, night ? nightSky() : morningSky())
  out += `<rect width="${w}" height="${h}" fill="url(#sky)"/>`
  if (night) out += stars(w, h, 50, 0.45, seed * 7 + 1) + moon(w * 0.88, h * 0.17, Math.min(w, h) * 0.058)
  else {
    out += sun(w * 0.18, h * 0.2, Math.min(w, h) * 0.075)
    const r = rng(seed * 3)
    ;[[0.3, 0.12, 0.12], [0.7, 0.08, 0.1], [0.55, 0.2, 0.08]].forEach(([x, y, l]) => (out += wisp(w * x, h * y, w * l, r)))
    out += birds([[w * 0.36, h * 0.16], [w * 0.39, h * 0.19], [w * 0.41, h * 0.15]], 5, mixHex(PIGMENT.forest, PIGMENT.sky, 0.3))
  }
  // Far hills, then two rows of houses (the far row paler), then the river and its near bank.
  const far = night ? mixHex(mixHex(PIGMENT.sky, PIGMENT.lavender, 0.3), DEEP, 0.56) : mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.5)
  out += hill("h0", ridge(w, h, 0.5, 0.08, seed * 5, 0.06), w, h, far, mixHex(far, night ? DEEP : PIGMENT.paper, 0.4), h * 0.3)
  const farRow = night ? mixHex(PIGMENT.lavender, DEEP, 0.62) : mixHex(PIGMENT.apricotWash, PIGMENT.sky, 0.25)
  const nearRow = night ? mixHex(PIGMENT.rose, DEEP, 0.7) : mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.55)
  out += `<g opacity="0.85">${rooftops(w, h, h * 0.66, u * 0.6, seed + 1, night, farRow)}</g>`
  out += rooftops(w, h, h * 0.74, u, seed + 2, night, nearRow)
  out += water(w, h, h * 0.74, h * 0.9, night ? mixHex(PIGMENT.sky, DEEP, 0.7) : mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.45), night ? w * 0.88 : w * 0.18, night ? PIGMENT.apricotWash : PIGMENT.paper, seed + 3, night)
  const bank = night ? mixHex(PIGMENT.forest, DEEP, 0.75) : mixHex(PIGMENT.leaf, PIGMENT.forest, 0.35)
  const bp = ridge(w, h, 0.92, 0.03, seed * 9, 0.02)
  const r = rng(seed * 11)
  out += hill("h9", bp, w, h, bank, mixHex(bank, night ? DEEP : PIGMENT.leaf, 0.4), h * 0.1, 0.3, undefined, grass(w, h, heightOn(bp), Math.round(w / 6), u * 0.4, { color: bank, shade: mixHex(bank, "#10180c", 0.4), light: night ? PIGMENT.lavenderWash : PIGMENT.leafWash }, r))
  return out + finish(w, h, night ? 0.14 : 0.5)
}

/** A lake between wooded hills: morning, or midnight with the moon on the water and one cabin window lit. */
export function lake(w: number, h: number, seed: number, night: boolean) {
  const u = Math.min(w, h) * 0.05
  let out = brushes(w, h, seed, u, night ? nightSky() : morningSky())
  out += `<rect width="${w}" height="${h}" fill="url(#sky)"/>`
  const lx = night ? w * 0.86 : w * 0.2
  if (night) out += stars(w, h, 54, 0.46, seed * 7 + 1) + moon(lx, h * 0.17, Math.min(w, h) * 0.058)
  else {
    out += sun(lx, h * 0.24, Math.min(w, h) * 0.075)
    const r = rng(seed * 3)
    ;[[0.35, 0.1, 0.12], [0.62, 0.16, 0.14], [0.8, 0.07, 0.08]].forEach(([x, y, l]) => (out += wisp(w * x, h * y, w * l, r)))
  }
  const cols = night
    ? [mixHex(mixHex(PIGMENT.lavender, PIGMENT.sky, 0.2), DEEP, 0.48), mixHex(PIGMENT.sky, DEEP, 0.62), mixHex(PIGMENT.leaf, DEEP, 0.78)]
    : [mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.5), mixHex(mixHex(PIGMENT.leaf, PIGMENT.sky, 0.5), PIGMENT.skyWash, 0.35), mixHex(PIGMENT.leaf, PIGMENT.forest, 0.3)]
  const mist = night ? mixHex(PIGMENT.lavender, DEEP, 0.5) : mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.55)
  const r = rng(seed * 13)
  // The far shore: hills down to the water line, wooded along the foot.
  const shore = h * 0.6
  const h0 = ridge(w, h, 0.4, 0.1, seed * 5, 0.1)
  out += hill("h0", h0, w, h, cols[0], mixHex(cols[0], mist, 0.7), h * 0.25)
  const h1 = ridge(w, h, 0.5, 0.08, seed * 5 + 13, -0.1)
  const ink: Ink = { color: mixHex(cols[1], PIGMENT.forest, night ? 0.2 : 0.4), shade: mixHex(cols[1], "#1c2a1c", 0.5), light: night ? PIGMENT.lavenderWash : PIGMENT.apricotWash }
  let on = ""
  ;[0.08, 0.3, 0.62, 0.78].forEach((x, i) => (on += stand(w * x, () => shore, 4 + i, u * 0.7, ink, r)))
  out += hill("h1", h1, w, h, cols[1], mixHex(cols[1], mist, 0.5), h * 0.14, 0.3, undefined, "", on)
  // A cabin on the far shore, its window lit at night.
  const cx = w * 0.7,
    cw = u * 1.4
  out += `<g filter="url(#twig)"><rect x="${f(cx)}" y="${f(shore - cw * 0.7)}" width="${f(cw)}" height="${f(cw * 0.7)}" fill="${mixHex(cols[1], night ? DEEP : PIGMENT.apricot, 0.3)}"/><path d="M${f(cx - cw * 0.1)} ${f(shore - cw * 0.7)} L${f(cx + cw / 2)} ${f(shore - cw * 1.15)} L${f(cx + cw * 1.1)} ${f(shore - cw * 0.7)} Z" fill="${mixHex(cols[1], "#10180c", 0.4)}"/><rect x="${f(cx + cw * 0.4)}" y="${f(shore - cw * 0.5)}" width="${f(cw * 0.22)}" height="${f(cw * 0.25)}" fill="${night ? mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.4) : mixHex(PIGMENT.sky, cols[1], 0.4)}"/></g>`
  if (night) out += `<circle cx="${f(cx + cw * 0.5)}" cy="${f(shore - cw * 0.4)}" r="${f(u * 1.2)}" fill="${PIGMENT.apricot}" opacity="0.14" filter="url(#wet)"/>`
  out += water(w, h, shore, h * 0.86, night ? mixHex(PIGMENT.sky, DEEP, 0.66) : mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.4), lx, night ? PIGMENT.apricotWash : PIGMENT.paper, seed + 3, night)
  // The near shore with grass.
  const bp = ridge(w, h, 0.9, 0.05, seed * 9, -0.04)
  out += hill("h2", bp, w, h, cols[2], mixHex(cols[2], night ? DEEP : PIGMENT.leaf, 0.4), h * 0.12, 0.3, undefined, grass(w, h, heightOn(bp), Math.round(w / 5), u * 0.45, { color: cols[2], shade: mixHex(cols[2], "#10180c", 0.4), light: night ? PIGMENT.lavenderWash : PIGMENT.leafWash }, r))
  return out + finish(w, h, night ? 0.14 : 0.5)
}

// ---------------------------------------------------------------- the closing card: the sky clear for words

/** The sea from the dunes: a low horizon, the sun up in a corner, sand and beach grass in front. */
export function coast(w: number, h: number, seed: number) {
  const u = Math.min(w, h) * 0.068
  let out = brushes(w, h, seed, u, morningSky(true))
  out += `<rect width="${w}" height="${h}" fill="url(#sky)"/>`
  const sx = w * 0.86,
    sy = h * 0.24
  out += sun(sx, sy, Math.min(w, h) * 0.085)
  const r = rng(seed * 3)
  ;[[0.86, 0.22, 0.2], [0.14, 0.12, 0.2], [0.6, 0.06, 0.12]].forEach(([x, y, l]) => (out += wisp(w * x, h * y, w * l, r)))
  out += birds([[w * 0.2, h * 0.2], [w * 0.225, h * 0.235], [w * 0.245, h * 0.19]], Math.max(u * 0.13, 4), mixHex(PIGMENT.forest, PIGMENT.sky, 0.3))
  // A headland far off on the left, then the sea.
  const sea = h * 0.7
  out += hill("h0", [[-60, sea - h * 0.06], [w * 0.08, sea - h * 0.08], [w * 0.2, sea - h * 0.03], [w * 0.3, sea + 4], [w + 60, sea + 4]], w, h, mixHex(PIGMENT.sky, PIGMENT.lavender, 0.3), mixHex(PIGMENT.skyWash, PIGMENT.paper, 0.4), h * 0.1)
  out += water(w, h, sea, h * 0.86, mixHex(PIGMENT.sky, PIGMENT.forest, 0.15), sx, PIGMENT.paper, seed + 3)
  // The surf, then dunes in front with beach grass.
  out += `<path d="${smooth(ridge(w, h, 0.855, 0.01, seed * 4))}" fill="none" stroke="${PIGMENT.paper}" stroke-width="${f(u * 0.12)}" opacity="0.8" filter="url(#ripple)"/>`
  const sand = mixHex(PIGMENT.apricotWash, PIGMENT.apricot, 0.25)
  const d1 = ridge(w, h, 0.87, 0.04, seed * 9, 0.03)
  out += hill("h1", d1, w, h, sand, mixHex(sand, PIGMENT.paper, 0.3), h * 0.12, 0.2, mixHex(sand, PIGMENT.apricot, 0.5))
  const d2 = ridge(w, h, 0.93, 0.08, seed * 11, -0.06)
  const grassInk: Ink = { color: mixHex(PIGMENT.leaf, PIGMENT.apricot, 0.3), shade: mixHex(PIGMENT.leaf, PIGMENT.forest, 0.4), light: PIGMENT.apricotWash }
  out += hill("h2", d2, w, h, mixHex(sand, PIGMENT.apricot, 0.2), sand, h * 0.1, 0.25, undefined, grass(w, h, heightOn(d2), Math.round(w / 5), u * 0.55, grassInk, r))
  return out + finish(w, h)
}

/** A meadow of wildflowers with a path running back to far hills, the sun up in a corner. */
export function meadow(w: number, h: number, seed: number) {
  const u = Math.min(w, h) * 0.068
  let out = brushes(w, h, seed, u, morningSky(true))
  out += `<rect width="${w}" height="${h}" fill="url(#sky)"/>`
  out += sun(w * 0.86, h * 0.22, Math.min(w, h) * 0.085)
  const r = rng(seed * 3)
  ;[[0.84, 0.2, 0.2], [0.12, 0.1, 0.2], [0.62, 0.05, 0.12]].forEach(([x, y, l]) => (out += wisp(w * x, h * y, w * l, r)))
  const far = [mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.5), mixHex(mixHex(PIGMENT.leaf, PIGMENT.sky, 0.5), PIGMENT.skyWash, 0.4)]
  const mist = mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.55)
  out += hill("h0", ridge(w, h, 0.66, 0.05, seed * 5, 0.05), w, h, far[0], mixHex(far[0], mist, 0.8), h * 0.2)
  out += hill("h1", ridge(w, h, 0.72, 0.04, seed * 5 + 13, -0.06), w, h, far[1], mixHex(far[1], mist, 0.7), h * 0.15)
  const field = mixHex(PIGMENT.leaf, PIGMENT.leafWash, 0.2)
  const mp = ridge(w, h, 0.79, 0.025, seed * 9, 0.02)
  const y = heightOn(mp)
  // The path: wide at the bottom, narrowing as it winds back to the hills.
  const path = `M${f(w * 0.42)} ${f(h + 20)} C${f(w * 0.48)} ${f(h * 0.93)} ${f(w * 0.6)} ${f(h * 0.88)} ${f(w * 0.56)} ${f(y(w * 0.56) + 2)} L${f(w * 0.565)} ${f(y(w * 0.565) + 2)} C${f(w * 0.63)} ${f(h * 0.88)} ${f(w * 0.56)} ${f(h * 0.94)} ${f(w * 0.58)} ${f(h + 20)} Z`
  let flowers = ""
  const pig = [PIGMENT.rose, PIGMENT.apricot, PIGMENT.lavender, PIGMENT.paper, PIGMENT.rose]
  for (let i = 0; i < Math.round(w / 2.2); i++) {
    const x = r() * w
    const depth = Math.pow(r(), 0.7)
    const fy = y(x) + (h - y(x)) * depth
    const s = u * (0.04 + depth * 0.1)
    flowers += `<circle cx="${f(x)}" cy="${f(fy)}" r="${f(s)}" fill="${pig[i % pig.length]}" opacity="${(0.5 + r() * 0.4).toFixed(2)}"/>`
  }
  const inside =
    `<path d="${path}" fill="${mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.3)}" opacity="0.85"/>` +
    grass(w, h, y, Math.round(w / 4), u * 0.4, { color: mixHex(PIGMENT.leaf, PIGMENT.forest, 0.4), shade: mixHex(PIGMENT.forest, "#1c2a1c", 0.3), light: PIGMENT.leafWash }, r) +
    `<g filter="url(#twig)">${flowers}</g>`
  const ink: Ink = { color: mixHex(far[1], PIGMENT.forest, 0.35), shade: mixHex(far[1], "#1c2a1c", 0.5), light: PIGMENT.apricotWash }
  const on = stand(w * 0.14, y, 4, u * 0.8, ink, r) + stand(w * 0.8, y, 3, u * 0.7, ink, r)
  out += hill("h2", mp, w, h, field, mixHex(field, PIGMENT.leaf, 0.4), h * 0.2, 0.3, undefined, inside, on)
  return out + finish(w, h)
}

/** Blue mountains over a still lake, snow on the peaks, pines on the near shore. */
export function mountains(w: number, h: number, seed: number) {
  const u = Math.min(w, h) * 0.068
  let out = brushes(w, h, seed, u, morningSky(true))
  out += `<rect width="${w}" height="${h}" fill="url(#sky)"/>`
  const sx = w * 0.86,
    sy = h * 0.2
  out += sun(sx, sy, Math.min(w, h) * 0.08)
  const r = rng(seed * 3)
  ;[[0.15, 0.12, 0.2], [0.6, 0.06, 0.12]].forEach(([x, y, l]) => (out += wisp(w * x, h * y, w * l, r)))
  const back = mixHex(PIGMENT.lavender, PIGMENT.skyWash, 0.55)
  const front = mixHex(PIGMENT.sky, PIGMENT.lavender, 0.3)
  const p0 = peaks(w, h, 0.79, 0.15, seed * 5, 4)
  const snow = p0.filter((_, i) => i % 2 === 1).map(([x, y]) => `<path d="M${f(x)} ${f(y)} l${f(-u * 0.6)} ${f(u * 0.7)} l${f(u * 0.3)} ${f(-u * 0.12)} l${f(u * 0.3)} ${f(u * 0.2)} l${f(u * 0.3)} ${f(-u * 0.2)} l${f(u * 0.3)} ${f(u * 0.1)} Z" fill="${PIGMENT.paper}" opacity="0.85"/>`).join("")
  out += hill("h0", p0, w, h, back, mixHex(back, PIGMENT.paper, 0.6), h * 0.2, 0.3, undefined, snow, "", true)
  out += hill("h1", peaks(w, h, 0.81, 0.06, seed * 5 + 17, 7), w, h, front, mixHex(front, PIGMENT.skyWash, 0.6), h * 0.12, 0.3, undefined, "", "", true)
  const shore = h * 0.81
  out += water(w, h, shore, h * 0.92, mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.3), sx, PIGMENT.paper, seed + 3)
  const near = mixHex(PIGMENT.leaf, PIGMENT.forest, 0.4)
  const bp = ridge(w, h, 0.93, 0.04, seed * 9, 0.05)
  const y = heightOn(bp)
  const ink: Ink = { color: mixHex(near, PIGMENT.forest, 0.3), shade: mixHex(near, "#1c2a1c", 0.5), light: PIGMENT.leafWash }
  const on = stand(w * 0.06, y, 6, u * 1.1, ink, r, 0) + stand(w * 0.9, y, 5, u, ink, r, 0) + stand(w * 0.3, y, 2, u * 0.7, ink, r, 0)
  out += hill("h2", bp, w, h, near, mixHex(near, PIGMENT.leaf, 0.4), h * 0.1, 0.3, undefined, grass(w, h, y, Math.round(w / 5), u * 0.4, ink, r), on)
  return out + finish(w, h)
}
