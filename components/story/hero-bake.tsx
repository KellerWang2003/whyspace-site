"use client"
// The hero painting drawn alone at ?w=&h= (or its grain tile, with &tile), for scripts/bake-hero.mjs to save.
import { useSyncExternalStore } from "react"
import { heroGrainMarkup, heroPaintingMarkup } from "@/components/story/hero-painting"

const never = () => () => {}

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
      dangerouslySetInnerHTML={{ __html: q.has("tile") ? heroGrainMarkup(w, h) : heroPaintingMarkup(w, h) }}
    />
  )
}
