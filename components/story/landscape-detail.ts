// The valley painted with more in it, for Bobbin's part (Keller, Dec 7: the paintings need more detail to feel
// high fidelity): wisps of cloud and a few birds by day; layered stars, a moon with a halo and a lit window by
// night; trees along the middle ridges and dry-brush grass on the nearest one, in both.
import { PIGMENT, rng } from "@/components/brand/hand"
import { smooth } from "@/components/story/landscape"

type Pt = [number, number]
const f = (n: number) => n.toFixed(1)
const mixHex = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const A = p(a),
    B = p(b)
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("")
}

function ridge(w: number, h: number, at: number, amp: number, seed: number, lean = 0, n = 5): Pt[] {
  const r = rng(seed)
  const pts: Pt[] = []
  for (let i = 0; i <= n; i++) pts.push([-60 + ((w + 120) * i) / n, h * (at + lean * (i / n - 0.5) + (r() - 0.5) * amp)])
  return pts
}

// Points along the smoothed ridge, so trees stand on the line the hill is painted with.
function along(pts: Pt[], per = 24): Pt[] {
  const out: Pt[] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[Math.min(i + 2, pts.length - 1)]
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    for (let s = 0; s < per; s++) {
      const t = s / per,
        u = 1 - t
      out.push([u * u * u * p1[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p2[0], u * u * u * p1[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p2[1]])
    }
  }
  return out
}
const yAt = (line: Pt[], x: number) => {
  for (let i = 0; i < line.length - 1; i++) if (line[i + 1][0] >= x) return line[i][1] + ((line[i + 1][1] - line[i][1]) * (x - line[i][0])) / (line[i + 1][0] - line[i][0] || 1)
  return line[line.length - 1][1]
}

const defs = (w: number, h: number, seed: number, extra = "") => `<defs>
<filter id="edge" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(Math.min(w, h) * 0.02)}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="0.5"/></filter>
<filter id="fine" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="${seed + 1}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${f(Math.min(w, h) * 0.05)}"/></filter>
<filter id="wisp" x="-30%" y="-100%" width="160%" height="300%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.08" numOctaves="3" seed="${seed + 5}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="18"/><feGaussianBlur stdDeviation="3"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="${seed + 3}"/><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 -1.1 0.62"/></filter>
<filter id="pool" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0035 0.006" numOctaves="3" seed="${seed + 9}"/><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.6 -0.72"/></filter>
<filter id="glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="3"/></filter>
${extra}</defs>`

const finish = (w: number, h: number, pool = 0.5) =>
  `<rect width="${w}" height="${h}" filter="url(#pool)" opacity="${pool}"/><rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.5" style="mix-blend-mode:multiply"/>`

function hill(id: string, pts: Pt[], w: number, h: number, color: string, mist: string, span: number, edge: number, crest: string) {
  const top = Math.min(...pts.map((p) => p[1]))
  const d = smooth(pts)
  return (
    `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(top)}" x2="0" y2="${f(top + span)}"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${mist}"/></linearGradient>` +
    `<g filter="url(#edge)"><path d="${d} L${w + 60} ${h + 60} L-60 ${h + 60} Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="${crest}" stroke-width="2" opacity="${edge}"/></g>`
  )
}

// Stands of trees on a ridge: a few clumps, each of round crowns and firs packed close, planted into the hill.
function trees(line: Pt[], w: number, from: number, to: number, size: number, color: string, seed: number, clumps: number) {
  const r = rng(seed)
  let out = `<g filter="url(#fine)">`
  for (let c = 0; c < clumps; c++) {
    const cx = w * (from + (to - from) * ((c + 0.2 + r() * 0.6) / clumps))
    const n = 3 + Math.floor(r() * 5)
    for (let i = 0; i < n; i++) {
      const x = cx + (i - n / 2) * size * (0.7 + r() * 0.4)
      const s = size * (0.7 + r() * 0.55)
      const y = yAt(line, x) + size * 1.1
      const t = mixHex(color, "#10180c", r() * 0.3)
      if (r() < 0.45) out += `<path d="M${f(x)} ${f(y - s * 2.4)} L${f(x + s * 0.6)} ${f(y)} L${f(x - s * 0.6)} ${f(y)} Z" fill="${t}" opacity="0.92"/>`
      else {
        out += `<ellipse cx="${f(x)}" cy="${f(y - s * 0.9)}" rx="${f(s * 0.7)}" ry="${f(s * 0.95)}" fill="${t}" opacity="0.9"/>`
        out += `<ellipse cx="${f(x + s * 0.22)}" cy="${f(y - s * 0.7)}" rx="${f(s * 0.36)}" ry="${f(s * 0.6)}" fill="#10180c" opacity="0.14"/>`
      }
    }
  }
  return out + `</g>`
}

// Short dry strokes of grass along the nearest ridge.
function grass(line: Pt[], w: number, h: number, color: string, seed: number) {
  const r = rng(seed)
  let out = `<g stroke="${color}" stroke-linecap="round" fill="none">`
  for (let i = 0; i < 220; i++) {
    const x = r() * w
    const y = yAt(line, x) + 4 + Math.pow(r(), 2) * h * 0.08
    const l = 4 + r() * 9
    out += `<path d="M${f(x)} ${f(y)} q${f((r() - 0.5) * 3)} ${f(-l / 2)} ${f((r() - 0.3) * 4)} ${f(-l)}" stroke-width="${(0.6 + r() * 0.8).toFixed(2)}" opacity="${(0.15 + r() * 0.3).toFixed(2)}"/>`
  }
  return out + `</g>`
}

const RIDGES: [number, number, number, number][] = [
  [0.34, 0.08, 0.1, 0.34],
  [0.46, 0.09, -0.12, 0.32],
  [0.6, 0.08, 0.1, 0.32],
  [0.75, 0.07, -0.1, 0.34],
  [0.91, 0.05, 0.06, 0.3],
]

/** Morning, with clouds, birds, trees and grass. */
export function valleyDay(w: number, h: number, seed: number, sunAt: [number, number] = [0.2, 0.2]) {
  const sky0 = mixHex(PIGMENT.skyWash, PIGMENT.paper, 0.2),
    sky1 = mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.2),
    sky2 = mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.7)
  const mist = mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.55)
  let out = defs(w, h, seed, `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky0}"/><stop offset="0.3" stop-color="${sky1}"/><stop offset="0.52" stop-color="${sky2}"/></linearGradient>`)
  out += `<rect width="${w}" height="${h}" fill="url(#sky)"/>`
  const sx = w * sunAt[0],
    sy = h * sunAt[1],
    sr = Math.min(w, h) * 0.075
  out += `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr * 2.8)}" fill="${mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.5)}" opacity="0.5" filter="url(#soft)"/>`
  out += `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr)}" fill="${mixHex(PIGMENT.apricot, PIGMENT.paper, 0.15)}" filter="url(#edge)"/>`
  const r = rng(seed * 3)
  // Wisps of cloud, long and thin, lit warm from below.
  for (let i = 0; i < 5; i++) {
    const cx = w * (0.1 + r() * 0.85),
      cy = h * (0.08 + r() * 0.22),
      rx = w * (0.06 + r() * 0.08)
    out += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(rx * 0.07)}" fill="${PIGMENT.paper}" opacity="${(0.55 + r() * 0.3).toFixed(2)}" filter="url(#wisp)"/>`
    out += `<ellipse cx="${f(cx + rx * 0.1)}" cy="${f(cy + rx * 0.06)}" rx="${f(rx * 0.7)}" ry="${f(rx * 0.035)}" fill="${PIGMENT.apricot}" opacity="0.18" filter="url(#wisp)"/>`
  }
  // A few birds, far off.
  for (let i = 0; i < 4; i++) {
    const bx = w * (0.32 + i * 0.045 + r() * 0.03),
      by = h * (0.16 + r() * 0.07),
      s = 4 + r() * 3
    out += `<path d="M${f(bx - s)} ${f(by)} q${f(s / 2)} ${f(-s * 0.6)} ${f(s)} 0 q${f(s / 2)} ${f(-s * 0.6)} ${f(s)} 0" fill="none" stroke="${PIGMENT.forest}" stroke-width="1.1" stroke-linecap="round" opacity="0.55"/>`
  }
  const colors = [
    mixHex(PIGMENT.sky, PIGMENT.skyWash, 0.5),
    mixHex(mixHex(PIGMENT.leaf, PIGMENT.sky, 0.5), PIGMENT.skyWash, 0.4),
    mixHex(PIGMENT.leaf, PIGMENT.leafWash, 0.35),
    mixHex(PIGMENT.leaf, PIGMENT.leafWash, 0.12),
    mixHex(PIGMENT.leaf, PIGMENT.forest, 0.45),
  ]
  RIDGES.forEach(([at, amp, lean, span], i) => {
    const color = colors[i]
    const pts = ridge(w, h, at, amp, seed * 5 + i * 13, lean)
    out += hill("h" + i, pts, w, h, color, i < 4 ? mixHex(color, mist, 0.8) : mixHex(color, PIGMENT.leaf, 0.5), h * span, 0.3, mixHex(color, "#20301a", 0.35))
    const line = along(pts)
    if (i === 1) out += trees(line, w, 0.05, 0.95, h * 0.011, mixHex(colors[1], PIGMENT.forest, 0.2), seed + i, 4)
    if (i === 2) out += trees(line, w, 0.5, 0.98, h * 0.018, mixHex(PIGMENT.leaf, PIGMENT.forest, 0.45), seed + i, 3)
    if (i === 3) out += trees(line, w, 0.02, 0.3, h * 0.026, mixHex(PIGMENT.leaf, PIGMENT.forest, 0.6), seed + i, 2)
    if (i === 4) out += grass(line, w, h, PIGMENT.forest, seed + 40)
  })
  return out + finish(w, h)
}

const DEEP = "#1b2040"
/** Night, with layered stars, a haloed moon, trees, grass and one lit window: your Bobbin, still up. */
export function valleyNightDetail(w: number, h: number, seed: number) {
  const sky0 = mixHex(PIGMENT.lavender, DEEP, 0.9),
    sky1 = mixHex(PIGMENT.lavender, DEEP, 0.66),
    sky2 = mixHex(mixHex(PIGMENT.lavender, PIGMENT.rose, 0.25), DEEP, 0.32)
  let out = defs(w, h, seed, `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky0}"/><stop offset="0.32" stop-color="${sky1}"/><stop offset="0.56" stop-color="${sky2}"/></linearGradient>`)
  out += `<rect width="${w}" height="${h}" fill="url(#sky)"/>`
  const r = rng(seed * 7 + 1)
  // A faint band of the Milky Way, then stars in three sizes, the brightest with a glow.
  out += `<ellipse cx="${f(w * 0.45)}" cy="${f(h * 0.2)}" rx="${f(w * 0.6)}" ry="${f(h * 0.05)}" transform="rotate(-12 ${f(w * 0.45)} ${f(h * 0.2)})" fill="${PIGMENT.lavenderWash}" opacity="0.1" filter="url(#wisp)"/>`
  for (let i = 0; i < 140; i++) {
    const y = Math.pow(r(), 1.4) * h * 0.5
    out += `<circle cx="${f(r() * w)}" cy="${f(y)}" r="${(0.4 + r() * 0.7).toFixed(2)}" fill="${PIGMENT.paper}" opacity="${(0.25 + r() * 0.5).toFixed(2)}"/>`
  }
  for (let i = 0; i < 9; i++) {
    const x = r() * w,
      y = Math.pow(r(), 1.3) * h * 0.4
    out += `<circle cx="${f(x)}" cy="${f(y)}" r="3.5" fill="${PIGMENT.lavenderWash}" opacity="0.5" filter="url(#glow)"/><circle cx="${f(x)}" cy="${f(y)}" r="1.4" fill="${PIGMENT.paper}"/>`
  }
  const mx = w * 0.8,
    my = h * 0.2,
    mr = Math.min(w, h) * 0.06
  out += `<circle cx="${f(mx)}" cy="${f(my)}" r="${f(mr * 3.6)}" fill="${PIGMENT.lavenderWash}" opacity="0.2" filter="url(#soft)"/>`
  out += `<circle cx="${f(mx)}" cy="${f(my)}" r="${f(mr * 1.5)}" fill="none" stroke="${PIGMENT.lavenderWash}" stroke-width="1" opacity="0.18" filter="url(#fine)"/>`
  out += `<circle cx="${f(mx)}" cy="${f(my)}" r="${f(mr)}" fill="${mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.35)}" filter="url(#edge)"/>`
  out += `<g filter="url(#fine)" fill="${mixHex(PIGMENT.lavender, PIGMENT.apricotWash, 0.6)}" opacity="0.45"><ellipse cx="${f(mx - mr * 0.3)}" cy="${f(my - mr * 0.2)}" rx="${f(mr * 0.28)}" ry="${f(mr * 0.2)}"/><ellipse cx="${f(mx + mr * 0.25)}" cy="${f(my + mr * 0.3)}" rx="${f(mr * 0.2)}" ry="${f(mr * 0.15)}"/><ellipse cx="${f(mx + mr * 0.35)}" cy="${f(my - mr * 0.35)}" rx="${f(mr * 0.1)}" ry="${f(mr * 0.08)}"/></g>`
  // A drift of mist between the far ridges.
  out += `<ellipse cx="${f(w * 0.5)}" cy="${f(h * 0.5)}" rx="${f(w * 0.7)}" ry="${f(h * 0.025)}" fill="${PIGMENT.lavenderWash}" opacity="0.14" filter="url(#wisp)"/>`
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
    const pts = ridge(w, h, at, amp, seed * 5 + i * 13, lean)
    out += hill("h" + i, pts, w, h, color, i < 4 ? mixHex(color, mist, 0.62) : mixHex(color, DEEP, 0.5), h * span, 0.35, mixHex(color, PIGMENT.lavenderWash, 0.45))
    const line = along(pts)
    if (i === 1) out += trees(line, w, 0.05, 0.95, h * 0.011, mixHex(colors[1], DEEP, 0.35), seed + i, 4)
    if (i === 2) {
      out += trees(line, w, 0.04, 0.45, h * 0.018, mixHex(colors[2], DEEP, 0.4), seed + i, 3)
      // A small house on the ridge, one window lit.
      const hx = w * 0.7,
        hy = yAt(line, hx) + h * 0.012,
        s = h * 0.03
      out += `<g filter="url(#fine)"><path d="M${f(hx - s)} ${f(hy)} L${f(hx - s)} ${f(hy - s * 0.9)} L${f(hx)} ${f(hy - s * 1.6)} L${f(hx + s)} ${f(hy - s * 0.9)} L${f(hx + s)} ${f(hy)} Z" fill="${mixHex(colors[2], DEEP, 0.55)}"/></g>`
      out += `<rect x="${f(hx - s * 0.32)}" y="${f(hy - s * 0.72)}" width="${f(s * 0.42)}" height="${f(s * 0.38)}" fill="${PIGMENT.apricot}" opacity="0.5" filter="url(#glow)"/>`
      out += `<rect x="${f(hx - s * 0.26)}" y="${f(hy - s * 0.66)}" width="${f(s * 0.3)}" height="${f(s * 0.26)}" fill="${mixHex(PIGMENT.apricot, PIGMENT.paper, 0.3)}"/>`
    }
    if (i === 3) out += trees(line, w, 0.72, 0.98, h * 0.026, mixHex(colors[3], DEEP, 0.5), seed + i, 2)
    if (i === 4) out += grass(line, w, h, mixHex(PIGMENT.lavenderWash, DEEP, 0.4), seed + 40)
  })
  return out + finish(w, h, 0.14)
}
