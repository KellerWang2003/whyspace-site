"use client"
// The close (Keller, Dec 13): the closing card opened out to the whole width, like the hero, and the footer drawn
// inside the same painting, standing on the pond's water (closing-painting.ts). The painting has to know where the
// footer starts, so the water lies under it: it's measured here, and painted again when that moves.
import { useLayoutEffect, useRef, useState } from "react"
import { PaintedFill } from "@/components/brand/painted-fill"
import { FooterContent } from "@/components/site-footer"
import { pondVista } from "@/components/story/closing-painting"

const SEED = 11
// The horizon, as a share of the way down to the footer.
const HORIZON = 0.62

export function ClosingPond({ title, children }: { title: string; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const foot = useRef<HTMLElement>(null)
  const [at, setAt] = useState<number | null>(null)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const measure = () => foot.current && setAt(foot.current.offsetTop)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={box} data-closing className="relative isolate">
      {/* This footer stands in for the layout's plain one, which steps aside while it's on the page. */}
      <style>{"body > footer[data-site-footer] { display: none }"}</style>
      {at !== null && (
        // The painting's top is the page's own paper (the cloud bank); its grain comes in softly over the first few px.
        <div aria-hidden className="absolute inset-0 -z-10" style={{ maskImage: `linear-gradient(to bottom, transparent 0, black ${Math.round(at * 0.04)}px)` }}>
          <PaintedFill key={at} color={`closing-pond-${at}`} seed={SEED} paint={(w, h) => pondVista(w, h, SEED, Math.round(at * HORIZON), at)} />
        </div>
      )}
      <section className="px-6 pt-44 pb-104 text-center sm:pt-64">
        <h2 className="mx-auto max-w-3xl type-display-xl text-balance">{title}</h2>
        {children}
      </section>
      <footer ref={foot}>
        <FooterContent onPaint className="pt-32" />
      </footer>
    </div>
  )
}
