"use client"
// Draws any of the site's SVG paintings alone at ?kind=&w=&h= for scripts/bake-hero.mjs and
// scripts/bake-paintings.mjs to save as static WebPs. Only reachable in `npm run dev` (app/bake/page.tsx).
import { useSyncExternalStore } from "react"
import { pondVista } from "@/components/story/closing-painting"
import { valley } from "@/components/story/landscape"
import { ICON_ART, paintedIconMarkup, type IconArt } from "@/components/story/painted-icon-art"
import { lake } from "@/components/story/scenes"
import { vistaLow } from "@/components/story/vista"

const never = () => () => {}

const HERO_SEED = 4
const HERO_HORIZON = 770
const HERO_HORIZON_PHONE = 520
const HERO_SIDE = 0.15
const HERO_NEAR = 320
const horizonFor = (w: number) => (w < 768 ? HERO_HORIZON_PHONE : HERO_HORIZON)

const stripGrain = (svg: string, w: number, h: number) =>
  svg.replace(`<rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.5" style="mix-blend-mode:multiply"/>`, "")

function heroPaintingMarkup(w: number, h: number) {
  return stripGrain(vistaLow(w, h, HERO_SEED, horizonFor(w), HERO_SIDE, true, HERO_NEAR), w, h)
}

function heroGrainMarkup(w: number, h: number) {
  const all = vistaLow(w, h, HERO_SEED, horizonFor(w), HERO_SIDE, true, HERO_NEAR)
  const defs = all.slice(0, all.indexOf("</defs>") + 7).replace('baseFrequency="0.75"', 'stitchTiles="stitch" baseFrequency="0.75"')
  return `${defs}<rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.5"/>`
}

function markupFor(q: URLSearchParams, w: number, h: number) {
  if (q.has("tile")) return heroGrainMarkup(w, h)
  const kind = q.get("kind")
  if (kind === "closing") {
    const at = Number(q.get("at") ?? Math.round(h * 0.68))
    const seed = Number(q.get("seed") ?? 11)
    return stripGrain(pondVista(w, h, seed, Math.round(at * 0.62), at), w, h)
  }
  if (kind === "lake-day" || kind === "lake-night") {
    const night = kind === "lake-night"
    const seed = Number(q.get("seed") ?? (night ? 6 : 4))
    return stripGrain(lake(w, h, seed, night), w, h)
  }
  if (kind === "valley") {
    const seed = Number(q.get("seed") ?? 6)
    return stripGrain(valley(w, h, seed, false), w, h)
  }
  if (kind === "icon") {
    const art = (q.get("art") ?? "clash") as IconArt
    return art in ICON_ART ? paintedIconMarkup(art, w, h) : ""
  }
  return heroPaintingMarkup(w, h)
}

export function HeroBake() {
  const search = useSyncExternalStore(never, () => location.search, () => null)
  if (search === null) return null
  const q = new URLSearchParams(search)
  const w = Number(q.get("w") ?? 1440)
  const h = Number(q.get("h") ?? 1495)
  return (
    <svg
      id="bake"
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      className="fixed top-0 left-0 z-50"
      style={{ isolation: "isolate" }}
      dangerouslySetInnerHTML={{ __html: markupFor(q, w, h) }}
    />
  )
}
