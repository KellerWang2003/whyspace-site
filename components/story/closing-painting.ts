// The painting that ends every page with a closing (Keller, Dec 13): the closing card opened out to the whole width
// and run down under the footer, so the footer stands in the picture. Rolling downs, nothing like the hero's peaks,
// in evening light: a house on a far fold, a road that leaves its door and winds down over each hill, the way the
// ground goes, onto a wooden dock in the middle of a pond, and a paper boat on the water. The pond's water pales to
// one even colour where the footer's words sit. Same brushes and pigments as the hero's painting (vista.ts).
import { PIGMENT, rng } from "@/components/brand/hand"
import { birds, grass, heightOn, smooth, stand, wisp, type Ink } from "@/components/story/landscape"
import { balloon, brushes, cloud, fence, finish, f, haystack, hill, house, mixHex, ridge, roundTreeSmall, smoke, type Pt } from "@/components/story/vista"

/** `hz` is the horizon and `foot` where the footer starts, both in px from the top; the painting runs to `h`. */
export function pondVista(w: number, h: number, seed: number, hz: number, foot: number) {
  const u = Math.min(w * 0.6, foot) * 0.05
  const t = hz / h
  const sky0 = PIGMENT.paper,
    sky1 = mixHex(PIGMENT.skyWash, PIGMENT.paper, 0.5),
    sky2 = mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.1),
    sky3 = mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.6)
  const extra =
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky0}"/><stop offset="${f(t * 0.12)}" stop-color="${mixHex(PIGMENT.skyWash, PIGMENT.paper, 0.75)}"/><stop offset="${f(t * 0.45)}" stop-color="${sky1}"/><stop offset="${(t * 0.82).toFixed(3)}" stop-color="${sky2}"/><stop offset="${t.toFixed(3)}" stop-color="${sky3}"/></linearGradient>` +
    `<filter id="cloud" x="-30%" y="-60%" width="160%" height="220%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="${seed + 13}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${f(u * 0.5)}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="${f(u * 0.08)}"/></filter>`
  let out = brushes(w, h, seed, u, extra)
  out += `<rect width="${w}" height="${h}" fill="url(#sky)"/>`
  out += `<ellipse cx="${f(w * 0.5)}" cy="${f(hz - u * 0.5)}" rx="${f(w * 0.55)}" ry="${f(u * 1.8)}" fill="${PIGMENT.apricotWash}" opacity="0.7" filter="url(#soft)"/>`
  const sx = w * 0.8,
    sy = hz * 0.74,
    sr = u * 1.3
  out += `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr * 3.4)}" fill="${mixHex(PIGMENT.apricot, PIGMENT.apricotWash, 0.4)}" opacity="0.55" filter="url(#soft)"/>`
  out += `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr)}" fill="${mixHex(PIGMENT.apricot, PIGMENT.paper, 0.15)}" filter="url(#wet)"/>`
  const r = rng(seed * 17 + 3)
  ;[[0.1, 0.22, 1.0], [0.9, 0.3, 0.7], [0.27, 0.62, 0.5], [0.66, 0.1, 0.45]].forEach(([x, y, s]) => {
    // the ones that would sit under the cloud bank are still drawn, so the land keeps its random draws, but left out
    const c = cloud(w * x, hz * (y + 0.12), u * 1.4 * s, r)
    if (y > 0.15) out += c
  })
  ;[[0.78, 0.62, 0.12], [0.16, 0.45, 0.1], [0.55, 0.08, 0.12], [0.42, 0.8, 0.14]].forEach(([x, y, l]) => {
    const c = wisp(w * x, hz * y, w * l, r)
    if (y > 0.15) out += c
  })
  // The top (Keller, Dec 13): the page's paper hangs over the sky as a bank of cloud, billowing at its lower edge,
  // high above the title, with a few small clouds broken off and drifting below it.
  const rb = rng(seed + 91)
  const by = hz * 0.06
  let billows = `<rect x="-40" y="-40" width="${w + 80}" height="${f(by + 40)}"/>`
  let shade = ""
  for (let x = -u * 2; x < w + u * 2; ) {
    const rr = u * (1.1 + rb() * 1.5)
    const cy = by + (rb() - 0.35) * u * 1.2
    billows += `<circle cx="${f(x)}" cy="${f(cy)}" r="${f(rr)}"/>`
    shade += `<ellipse cx="${f(x)}" cy="${f(cy + rr * 0.72)}" rx="${f(rr * 1.05)}" ry="${f(rr * 0.28)}"/>`
    x += rr * (1.1 + rb() * 0.5)
  }
  out += `<g filter="url(#cloud)"><g fill="${PIGMENT.lavenderWash}" opacity="0.35" filter="url(#soft)">${shade}</g><g fill="${PIGMENT.paper}">${billows}</g></g>`
  ;[[0.18, 0.17, 0.3], [0.64, 0.15, 0.26], [0.86, 0.22, 0.22]].forEach(([x, y, s]) => (out += cloud(w * x, hz * y, u * 1.4 * s, rb)))
  out += balloon(w * 0.9, hz * 0.45, u * 0.42)
  out += birds([[0.2, 0.36], [0.22, 0.33], [0.235, 0.38], [0.72, 0.5], [0.735, 0.53]].map(([x, y]) => [w * x, hz * y] as Pt), Math.max(u * 0.13, 4), mixHex(PIGMENT.forest, PIGMENT.sky, 0.3))

  const mist = mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.5)
  const land = foot - hz
  // Rolling downs, round and soft, nothing like the hero's peaks: two far ones in haze, then the meadow's folds.
  const AT = [-0.02, 0.06, 0.2, 0.42, 0.6].map((k) => (hz + land * k) / h)
  const cols = [
    mixHex(mixHex(PIGMENT.lavender, PIGMENT.sky, 0.5), PIGMENT.paper, 0.45),
    mixHex(mixHex(PIGMENT.leaf, PIGMENT.sky, 0.6), PIGMENT.skyWash, 0.4),
    mixHex(mixHex(PIGMENT.leaf, PIGMENT.sky, 0.25), PIGMENT.leafWash, 0.3),
    mixHex(PIGMENT.leaf, PIGMENT.leafWash, 0.2),
    mixHex(PIGMENT.leaf, PIGMENT.forest, 0.25),
  ]
  // The road starts on the fold under the house and widens as it comes toward you.
  const roadTop = hz + land * 0.1
  const rutCol = mixHex(PIGMENT.apricot, "#7a5a3a", 0.45)
  // The pond's road (Keller, Dec 13): laid on the land, one piece per hill. It comes over each crest, winds across
  // that hill's face, and goes out of sight behind the next crest at the same place it comes over it, so it follows
  // the ground instead of jumping through it; on the near meadow it swings back to the middle and runs onto the dock.
  const crest = AT.map((at, i) => {
    const amp = (u * (i < 2 ? 1.6 : 0.9 + i * 0.3)) / h
    return heightOn(ridge(w, h, at, amp, seed * 7 + i * 19, (i % 2 ? -1 : 1) * amp * 0.6, i < 2 ? 4 : 6))
  })
  const bankY = foot - u * 1.9
  const depthHalf = (y: number) => w * (0.003 + 0.03 * Math.pow(Math.max(0, (y - roadTop) / (foot - roadTop)), 1.6))
  // [hill, from, to, swing]: swing bends the piece sideways in its middle, as a fraction of the width
  const PLAN: [number, number, number, number][] = [
    [2, 0.535, 0.65, 0.02],
    [3, 0.65, 0.47, 0],
    [4, 0.47, 0.5, -0.035],
  ]
  const segRoad = (i: number, a: number, b: number, swing = 0) => {
    const last = i === 4
    const ax = w * a,
      bx = w * b
    const yTop = i === 2 ? crest[2](ax) + u * 0.12 : crest[i](ax) - 3
    const yBot = last ? bankY + u * 0.15 : crest[i + 1](bx) + u * 0.8
    const N = 60
    const P: { x: number; y: number; hw: number }[] = []
    for (let n = 0; n <= N; n++) {
      const t = n / N
      const tx = last ? Math.min(1, t / 0.72) : t
      const e = tx * tx * (3 - 2 * tx)
      const x = ax + (bx - ax) * e + w * swing * Math.sin(Math.PI * tx)
      const y = yTop + (yBot - yTop) * (0.3 * t + 0.7 * t * t)
      let hw = depthHalf(y)
      if (i === 2) hw *= Math.min(1, 0.6 + t * 2)
      if (last) hw = hw + (u * 0.8 - hw) * Math.max(0, (t - 0.7) / 0.3)
      P.push({ x, y, hw })
    }
    const Lp: Pt[] = [],
      Rp: Pt[] = []
    const ruts: [Pt[], Pt[]] = [[], []]
    P.forEach((p, n) => {
      const q = P[Math.min(N, n + 1)],
        o = P[Math.max(0, n - 1)]
      let dx = q.x - o.x,
        dy = q.y - o.y
      const len = Math.hypot(dx, dy) || 1
      dx /= len
      dy /= len
      // the road's width lies flat on the ground: foreshortened up and down
      const nx = -dy,
        ny = dx * 0.4
      Lp.push([p.x + nx * p.hw, p.y + ny * p.hw])
      Rp.push([p.x - nx * p.hw, p.y - ny * p.hw])
      ruts[0].push([p.x + nx * p.hw * 0.42, p.y + ny * p.hw * 0.42])
      ruts[1].push([p.x - nx * p.hw * 0.42, p.y - ny * p.hw * 0.42])
    })
    const d = smooth(Lp) + " L" + [...Rp].reverse().map((p) => `${f(p[0])} ${f(p[1])}`).join(" L") + " Z"
    const col = mixHex(PIGMENT.apricotWash, PIGMENT.paper, 0.25)
    let g = `<path d="${d}" fill="${col}" opacity="0.95" filter="url(#edge)"/>`
    // the lower edge in a little shade, so the road sits on the slope
    g += `<path d="${smooth(Rp)}" fill="none" stroke="${mixHex(PIGMENT.forest, "#5a4632", 0.4)}" stroke-width="${f(Math.max(0.8, P[N >> 1].hw * 0.12))}" opacity="0.18" filter="url(#wet)"/>`
    let rt = ""
    for (const line of ruts)
      for (let n = 0; n < line.length - 1; n++) {
        if (r() < 0.2 || (last && n > N * 0.75)) continue
        rt += `<path d="M${f(line[n][0])} ${f(line[n][1])} L${f(line[n + 1][0])} ${f(line[n + 1][1])}" stroke="${rutCol}" stroke-width="${f(Math.max(0.6, P[n].hw * 0.09))}" stroke-linecap="round" opacity="${(0.22 + r() * 0.2).toFixed(2)}"/>`
      }
    return g + `<g filter="url(#twig)">${rt}</g>`
  }
  AT.forEach((at, i) => {
    const color = cols[i]
    const amp = (u * (i < 2 ? 1.6 : 0.9 + i * 0.3)) / h
    const pts = ridge(w, h, at, amp, seed * 7 + i * 19, (i % 2 ? -1 : 1) * amp * 0.6, i < 2 ? 4 : 6)
    const y = heightOn(pts)
    const size = u * [0.3, 0.4, 0.6, 0.85, 1.25][i]
    const deep = land * 0.35
    const ink: Ink = { color: mixHex(color, PIGMENT.forest, 0.35 + i * 0.08), shade: mixHex(color, "#1c2a1c", 0.45 + i * 0.06), light: mixHex(color, PIGMENT.apricotWash, 0.4) }
    let inside = ""
    for (let k = 0; k < 5; k++) {
      const x = w * (k / 4) + (r() - 0.5) * w * 0.15
      const warm = x > w * 0.55
      inside += `<ellipse cx="${f(x)}" cy="${f(y(x) + deep * 0.3)}" rx="${f(w * (0.1 + r() * 0.06))}" ry="${f(deep * 0.25)}" fill="${warm ? mixHex(PIGMENT.apricot, color, 0.4) : mixHex(PIGMENT.sky, color, 0.5)}" opacity="${warm ? 0.26 : 0.14}" filter="url(#bloom)"/>`
    }
    // soft fields on the folds, warm on the sunny side
    if (i >= 1 && i <= 3) {
      const tints = [PIGMENT.apricot, mixHex(PIGMENT.leaf, PIGMENT.apricot, 0.5), PIGMENT.leafWash]
      for (let k = 0; k < 5; k++) {
        const x = w * (0.08 + k * 0.21 + (r() - 0.5) * 0.06)
        inside += `<ellipse cx="${f(x)}" cy="${f(y(x) + size * 1.4)}" rx="${f(w * 0.07)}" ry="${f(size * 0.6)}" fill="${tints[(i + k) % 3]}" opacity="0.3" filter="url(#wet)"/>`
      }
    }
    inside += `<path d="${smooth(pts)}" fill="none" stroke="${mixHex(color, "#20301a", 0.3)}" stroke-width="${f(size * 0.6)}" opacity="0.14" filter="url(#wet)"/>`
    const pl = PLAN.find((q) => q[0] === i)
    if (pl) inside += segRoad(pl[0], pl[1], pl[2], pl[3])
    let on = ""
    if (i === 1) on += stand(w * 0.2, y, 3, size, ink, r) + stand(w * 0.68, y, 2, size, ink, r)
    if (i === 2) {
      const wall = mixHex(PIGMENT.paper, PIGMENT.apricotWash, 0.55),
        roof = mixHex(PIGMENT.rose, "#6b3a2a", 0.5)
      const hx = w * 0.53
      on += `<g filter="url(#twig)">${house(hx, y(hx) + size * 0.5, size * 0.75, wall, roof)}</g>` + smoke(hx - size * 0.1, y(hx) - size * 0.5, size * 0.8)
      for (let k = 0; k < 4; k++) on += `<g filter="url(#twig)">${roundTreeSmall(w * (0.08 + k * 0.045), y(w * (0.08 + k * 0.045)) + size * (0.4 + k * 0.12), size * 0.8, ink)}</g>`
    }
    if (i === 3) {
      on += `<g filter="url(#twig)">${[0.74, 0.81, 0.87].map((k) => haystack(w * k, y(w * k) + size * 1.0, size * 0.34)).join("")}</g>`
      on += fence(w * 0.6, w * 0.95, (x) => y(x) + size * 2.2, size * 0.45, mixHex("#6b5038", PIGMENT.forest, 0.2))
    }
    if (i === 4) {
      inside += grass(w, h, y, Math.round(w / 3), u * 0.6, { color: mixHex(PIGMENT.leaf, PIGMENT.forest, 0.4), shade: mixHex(PIGMENT.forest, "#1c2a1c", 0.3), light: PIGMENT.leafWash }, r)
      let flowers = ""
      const pig = [PIGMENT.rose, PIGMENT.apricot, PIGMENT.lavender, PIGMENT.paper]
      const low = foot + u
      for (let k = 0; k < Math.round(w / 3); k++) {
        const x = r() * w
        const fy = y(x) + (low - y(x)) * Math.pow(r(), 0.8)
        flowers += `<circle cx="${f(x)}" cy="${f(fy)}" r="${f(u * (0.06 + r() * 0.07))}" fill="${pig[k % 4]}" opacity="${(0.5 + r() * 0.4).toFixed(2)}"/>`
      }
      inside += `<g filter="url(#twig)">${flowers}</g>`
      on += stand(w * 0.02, y, 4, size * 1.4, ink, r) + stand(w * 0.985, y, 3, size * 1.3, ink, r)
    }
    out += hill("d" + i, pts, w, h, color, i < 3 ? mixHex(color, mist, 0.6) : mixHex(color, PIGMENT.leaf, 0.5), deep, inside, on)
  })
  {
    // The pond (Keller, Dec 13): a straight grassy bank, no sand, where the meadow stops and the water starts. The
    // water holds only a short, soft reflection of the bank, then settles into one pale colour, so the footer reads
    // on it.
    const wl = foot - u * 0.3
    const landEdge = (x: number) => wl - u * 1.6 + u * 0.18 * Math.sin((x / w) * Math.PI * 1.6 + 0.6) + u * 0.08 * Math.sin((x / w) * Math.PI * 7.3)
    const rx = w * 0.5
    // a pond, not a beach (Keller): the meadow's grass runs right to the water, a dark wet lip of earth under it
    const sand = (x: number) => u * (0.28 + 0.06 * Math.sin((x / w) * Math.PI * 3.1 + 1.1))
    const waterEdge = (x: number) => landEdge(x) + sand(x)
    const top: Pt[] = [],
      low: Pt[] = []
    for (let i = 0; i <= 48; i++) {
      const x = -40 + ((w + 80) * i) / 48
      top.push([x, landEdge(x)])
      low.push([x, waterEdge(x)])
    }
    const topD = smooth(top)
    const lowD = smooth(low)
    const earth = mixHex(mixHex(PIGMENT.forest, "#5a4632", 0.45), PIGMENT.leaf, 0.2)
    let shore = `<g filter="url(#edge)"><path d="${topD} L${w + 60} ${h + 60} L-60 ${h + 60} Z" fill="${earth}" opacity="0.85"/></g>`
    // the grass's edge hanging over the lip, blades dipping toward the water
    let blades = ""
    for (let x = -10; x < w + 10; x += 2 + r() * 3.5) {
      const y = landEdge(x) - u * 0.05
      const tall = u * (0.15 + Math.pow(r(), 1.5) * 0.45)
      const down = r() < 0.45
      blades += `<path d="M${f(x - 1)} ${f(y)} q${f(tall * 0.2)} ${f(down ? tall * 0.5 : -tall * 0.5)} ${f((r() - 0.3) * tall * 0.6)} ${f(down ? tall * 0.9 : -tall)} q${f(0.6)} ${f(down ? -tall * 0.4 : tall * 0.5)} ${f(2.2)} ${f(down ? -tall * 0.9 : tall)} Z" fill="${[mixHex(PIGMENT.leaf, PIGMENT.forest, 0.35), mixHex(PIGMENT.leaf, PIGMENT.apricot, 0.2), mixHex(PIGMENT.forest, "#1c2a1c", 0.15)][Math.floor(r() * 3)]}" opacity="${(0.6 + r() * 0.35).toFixed(2)}"/>`
    }
    shore += `<g filter="url(#twig)">${blades}</g>`
    // reeds in clumps along the bank, none where the road comes down
    let reeds = ""
    for (let k = 0; k < 22; k++) {
      const x0 = r() * w
      if (Math.abs(x0 - rx) < u * 4) continue
      const n = 4 + Math.floor(r() * 6)
      for (let j = 0; j < n; j++) {
        const x = x0 + (r() - 0.5) * u * 1.2
        const yb = waterEdge(x) + u * 0.1
        const tall = u * (0.6 + Math.pow(r(), 1.3) * 1.2)
        const lean = (r() - 0.5) * tall * 0.4
        reeds += `<path d="M${f(x - 1)} ${f(yb)} Q${f(x + lean * 0.3)} ${f(yb - tall * 0.6)} ${f(x + lean)} ${f(yb - tall)} Q${f(x + lean * 0.3 + 1.2)} ${f(yb - tall * 0.5)} ${f(x + 1.4)} ${f(yb)} Z" fill="${[mixHex(PIGMENT.leaf, PIGMENT.forest, 0.5), mixHex(PIGMENT.leaf, PIGMENT.apricot, 0.3), mixHex(PIGMENT.forest, "#1c2a1c", 0.2)][j % 3]}" opacity="${(0.55 + r() * 0.35).toFixed(2)}"/>`
        if (r() < 0.14) reeds += `<ellipse cx="${f(x + lean)}" cy="${f(yb - tall + u * 0.15)}" rx="${f(u * 0.07)}" ry="${f(u * 0.2)}" fill="#6b4a32" opacity="0.8"/>`
      }
    }
    shore += `<g filter="url(#twig)">${reeds}</g>`
    out += shore
    const scene = out
    out = `<g id="scene">${scene}</g>`
    const axis = wl - u * 1.3
    const waterShape = `${lowD} L${w + 60} ${h + 60} L-60 ${h + 60} Z`
    const near = mixHex(PIGMENT.skyWash, PIGMENT.sky, 0.25)
    const calm = mixHex(PIGMENT.skyWash, PIGMENT.paper, 0.35)
    out += `<defs><clipPath id="water"><path d="${waterShape}"/></clipPath>` +
      `<filter id="refl" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="${f(u * 0.25)} ${f(u * 0.7)}"/></filter>` +
      `<linearGradient id="wbase" gradientUnits="userSpaceOnUse" x1="0" y1="${f(axis)}" x2="0" y2="${f(h)}"><stop offset="0" stop-color="${near}"/><stop offset="0.18" stop-color="${calm}"/><stop offset="0.75" stop-color="${mixHex(calm, PIGMENT.paper, 0.6)}"/><stop offset="1" stop-color="${PIGMENT.paper}"/></linearGradient>` +
      `<linearGradient id="rfade" gradientUnits="userSpaceOnUse" x1="0" y1="${f(axis)}" x2="0" y2="${f(axis + u * 3.5)}"><stop offset="0" stop-color="#fff" stop-opacity="0.85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>` +
      `<mask id="rmask"><rect x="-50" y="${f(axis - u)}" width="${w + 100}" height="${f(u * 7)}" fill="url(#rfade)"/></mask></defs>`
    out += `<g clip-path="url(#water)"><rect x="-50" y="${f(wl - u * 2)}" width="${w + 100}" height="${f(h - wl + u * 3)}" fill="url(#wbase)"/>` +
      // the bank's reflection: short, soft, gone before the footer's words
      `<g mask="url(#rmask)"><g filter="url(#refl)"><use href="#scene" transform="matrix(1 0 0 -1 0 ${f(2 * axis)})"/></g></g>` +
      // the low sun's path on the water
      `<ellipse cx="${f(sx)}" cy="${f(wl + u * 3)}" rx="${f(u * 1.3)}" ry="${f(u * 4)}" fill="${PIGMENT.apricot}" opacity="0.22" filter="url(#bloom)"/>` +
      `</g>`
    // lily pads in a few patches near the bank
    let pads = ""
    for (let k = 0; k < 18; k++) {
      const cxp = (k < 9 ? w * 0.18 : w * 0.72) + (r() - 0.5) * w * 0.12
      const cyp = waterEdge(cxp) + u * (0.6 + r() * 1.4)
      const rr = u * (0.14 + r() * 0.12)
      pads += `<ellipse cx="${f(cxp)}" cy="${f(cyp)}" rx="${f(rr)}" ry="${f(rr * 0.4)}" fill="${mixHex(PIGMENT.leaf, PIGMENT.forest, 0.3)}" opacity="0.55"/>`
      if (r() < 0.2) pads += `<circle cx="${f(cxp + rr * 0.3)}" cy="${f(cyp - rr * 0.2)}" r="${f(rr * 0.25)}" fill="${PIGMENT.rose}" opacity="0.7"/>`
    }
    out += `<g filter="url(#twig)">${pads}</g>`
    // a thin bright line where the water lies against the bank, and a few ripples near the shore only
    out += `<path d="${lowD}" fill="none" stroke="${PIGMENT.paper}" stroke-width="1.6" opacity="0.7" filter="url(#twig)"/>`
    let lines = ""
    for (let k = 0; k < 24; k++) {
      const x = r() * w
      const yy = waterEdge(x) + u * (0.5 + Math.pow(r(), 1.5) * 2.5)
      lines += `<path d="M${f(x)} ${f(yy)} l${f(w * (0.02 + r() * 0.05))} 0" stroke="${PIGMENT.paper}" stroke-width="1.3" opacity="${(0.35 + r() * 0.35).toFixed(2)}"/>`
    }
    out += `<g filter="url(#twig)">${lines}</g>`
    // a small wooden dock where the road ends, drawn last so it stands on the water (Keller: layering + perspective).
    // Seen from a little above: the deck widens toward you, planks run across it, its front edge shows its thickness,
    // posts go down into the water, and the bank's grass hangs over its land end.
    {
      const y0 = landEdge(rx) + u * 0.05,
        len = u * 2.3
      const wood = mixHex("#9a7a56", PIGMENT.apricotWash, 0.25),
        lit = mixHex(wood, PIGMENT.paper, 0.25),
        dark = "#5a4632"
      const hw0 = u * 0.8,
        hw1 = u * 1.15
      const at = (t: number) => [rx - (hw0 + (hw1 - hw0) * t), rx + (hw0 + (hw1 - hw0) * t), y0 + len * t] as const
      const [l0, r0] = at(0),
        [l1, r1, y1] = at(1)
      const th = u * 0.22
      let d = ""
      // posts first, so the deck sits on them
      for (const t of [0.45, 1]) {
        const [l, rr, y] = at(t)
        for (const x of [l + u * 0.12, rr - u * 0.12]) d += `<rect x="${f(x - u * 0.07)}" y="${f(y)}" width="${f(u * 0.14)}" height="${f(u * (0.55 + t * 0.35))}" fill="${dark}" opacity="0.85"/>`
      }
      d += `<path d="M${f(l0)} ${f(y0)} L${f(r0)} ${f(y0)} L${f(r1)} ${f(y1)} L${f(l1)} ${f(y1)} Z" fill="${wood}"/>`
      // planks across, closer together far off
      for (let k = 1; k < 9; k++) {
        const t = Math.pow(k / 9, 0.85)
        const [l, rr, y] = at(t)
        d += `<path d="M${f(l)} ${f(y)} L${f(rr)} ${f(y)}" stroke="${dark}" stroke-width="0.9" opacity="0.35"/>`
      }
      // a lit board edge along the sunny side, then the front edge's thickness
      d += `<path d="M${f(r0)} ${f(y0)} L${f(r1)} ${f(y1)}" stroke="${lit}" stroke-width="1.4" opacity="0.8"/>`
      d += `<path d="M${f(l1)} ${f(y1)} L${f(r1)} ${f(y1)} L${f(r1)} ${f(y1 + th)} L${f(l1)} ${f(y1 + th)} Z" fill="${mixHex(wood, dark, 0.45)}"/>`
      // its reflection: a soft dark smear under the front edge
      out += `<ellipse cx="${f(rx)}" cy="${f(y1 + th + u * 0.7)}" rx="${f((r1 - l1) * 0.45)}" ry="${f(u * 0.55)}" fill="${dark}" opacity="0.12" filter="url(#wet)"/>`
      out += `<g filter="url(#twig)">${d}</g>`
      // grass over the land end
      let g = ""
      for (let x = l0 - u * 0.4; x < r0 + u * 0.4; x += 2 + r() * 2.5) {
        const y = landEdge(x) + u * 0.08
        const tall = u * (0.2 + r() * 0.35)
        g += `<path d="M${f(x - 1)} ${f(y)} q${f(tall * 0.2)} ${f(-tall * 0.5)} ${f((r() - 0.5) * tall * 0.6)} ${f(-tall)} q${f(0.6)} ${f(tall * 0.5)} ${f(2.2)} ${f(tall)} Z" fill="${[mixHex(PIGMENT.leaf, PIGMENT.forest, 0.35), mixHex(PIGMENT.leaf, PIGMENT.apricot, 0.2)][Math.floor(r() * 2)]}" opacity="0.8"/>`
      }
      out += `<g filter="url(#twig)">${g}</g>`
    }
    // a paper boat drifting on the pond, folded from the same paper as the page
    {
      const bx = w * 0.34,
        by = waterEdge(w * 0.34) + u * 2.2,
        s2 = u * 0.9
      const paper = PIGMENT.paper,
        fold = mixHex(PIGMENT.paper, PIGMENT.lavenderWash, 0.55),
        crease = mixHex(PIGMENT.lavender, "#6b6058", 0.4)
      let bt = ""
      // hull: wide at the top, narrow at the waterline, its two faces
      bt += `<path d="M${f(bx - s2 * 1.15)} ${f(by - s2 * 0.42)} L${f(bx + s2 * 1.15)} ${f(by - s2 * 0.42)} L${f(bx + s2 * 0.72)} ${f(by)} L${f(bx - s2 * 0.72)} ${f(by)} Z" fill="${fold}"/>`
      bt += `<path d="M${f(bx - s2 * 1.15)} ${f(by - s2 * 0.42)} L${f(bx)} ${f(by - s2 * 0.42)} L${f(bx)} ${f(by)} L${f(bx - s2 * 0.72)} ${f(by)} Z" fill="${paper}" opacity="0.9"/>`
      // the sail: two triangles, one in the light
      bt += `<path d="M${f(bx - s2 * 0.62)} ${f(by - s2 * 0.42)} L${f(bx + s2 * 0.05)} ${f(by - s2 * 1.35)} L${f(bx)} ${f(by - s2 * 0.42)} Z" fill="${paper}"/>`
      bt += `<path d="M${f(bx)} ${f(by - s2 * 0.42)} L${f(bx + s2 * 0.05)} ${f(by - s2 * 1.35)} L${f(bx + s2 * 0.62)} ${f(by - s2 * 0.42)} Z" fill="${fold}"/>`
      bt += `<path d="M${f(bx + s2 * 0.05)} ${f(by - s2 * 1.35)} L${f(bx)} ${f(by - s2 * 0.42)} M${f(bx - s2 * 1.15)} ${f(by - s2 * 0.42)} L${f(bx + s2 * 1.15)} ${f(by - s2 * 0.42)}" stroke="${crease}" stroke-width="0.8" opacity="0.5"/>`
      // its reflection and a ring of ripples around it
      bt += `<path d="M${f(bx - s2 * 0.72)} ${f(by + 1)} L${f(bx + s2 * 0.72)} ${f(by + 1)} L${f(bx + s2 * 0.5)} ${f(by + s2 * 0.5)} L${f(bx - s2 * 0.5)} ${f(by + s2 * 0.5)} Z" fill="${fold}" opacity="0.35" filter="url(#bloom)"/>`
      bt += `<ellipse cx="${f(bx)}" cy="${f(by + 1)}" rx="${f(s2 * 1.7)}" ry="${f(s2 * 0.22)}" fill="none" stroke="${PIGMENT.paper}" stroke-width="1.2" opacity="0.6"/>`
      bt += `<ellipse cx="${f(bx)}" cy="${f(by + 2)}" rx="${f(s2 * 2.5)}" ry="${f(s2 * 0.34)}" fill="none" stroke="${PIGMENT.paper}" stroke-width="1" opacity="0.35"/>`
      out += `<g filter="url(#twig)">${bt}</g>`
    }
  }
  return out + finish(w, h)
}
