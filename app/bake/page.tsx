import { notFound } from "next/navigation"
import { HeroBake } from "@/components/story/hero-bake"

// Draws the hero painting for scripts/bake-hero.mjs to save as pictures. Only in `npm run dev`.
export default function BakePage() {
  if (process.env.NODE_ENV !== "development") notFound()
  return <HeroBake />
}
