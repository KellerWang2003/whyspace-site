"use client"
// A motion specimen on /design-system. It plays over and over while it's on screen, so you can watch it, and
// again on Replay. It plays through the Web Animations API with the same curves and times as the tokens
// (globals.css), so it shows even when the computer asks for less motion: the page's own reveals still
// respect that.
import { useCallback, useEffect, useRef } from "react"
import { RotateCcw } from "lucide-react"
import { spreadWash } from "@/components/brand/paint"

type Kind = "rise" | "bloom" | "land" | "draw"

const SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)"
const GLIDE = "cubic-bezier(0.65, 0, 0.35, 1)"
const EVERY_MS = 3200
const BLOOM_EVERY_MS = 4800

function play(box: HTMLElement, kind: Kind) {
  const el = box.firstElementChild as HTMLElement | null
  if (!el) return
  if (kind === "rise")
    el.animate(
      [
        { opacity: 0, transform: "translateY(24px)", filter: "blur(2px)" },
        { opacity: 1, transform: "none", filter: "blur(0)" },
      ],
      { duration: 800, easing: SETTLE, fill: "both" },
    )
  if (kind === "bloom") for (const svg of el.querySelectorAll("[data-wash-bloom]")) spreadWash(svg)
  if (kind === "land")
    el.animate(
      [
        { opacity: 0, transform: "translateY(-28px) rotate(-3deg)" },
        { opacity: 1, transform: "translateY(3px) rotate(0.5deg)", offset: 0.6 },
        { opacity: 1, transform: "none" },
      ],
      { duration: 900, easing: SETTLE, fill: "both" },
    )
  if (kind === "draw")
    for (const path of el.querySelectorAll<SVGPathElement>("path.ribbon-draw"))
      path.animate(
        [
          { strokeDasharray: "100 300", strokeDashoffset: 100 },
          { strokeDasharray: "100 300", strokeDashoffset: 0 },
        ],
        { duration: 1400, easing: GLIDE, fill: "both" },
      )
}

export function MotionDemo({ title, kind = "rise", children }: { title: string; kind?: Kind; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const replay = useCallback(() => box.current && play(box.current, kind), [kind])
  useEffect(() => {
    const el = box.current
    if (!el) return
    let timer = 0
    const seen = new IntersectionObserver(([e]) => {
      window.clearInterval(timer)
      if (!e.isIntersecting) return
      replay()
      timer = window.setInterval(replay, kind === "bloom" ? BLOOM_EVERY_MS : EVERY_MS)
    })
    seen.observe(el)
    return () => {
      seen.disconnect()
      window.clearInterval(timer)
    }
  }, [replay, kind])
  return (
    <div className="flex flex-col gap-3">
      <div className="relative isolate flex h-56 items-center justify-center overflow-hidden rounded-card bg-layer">
        <div ref={box} className="flex w-full items-center justify-center">
          {children}
        </div>
        <button
          onClick={replay}
          className="absolute right-3 bottom-3 flex size-8 items-center justify-center rounded-full bg-background text-muted-foreground transition-colors hover:text-foreground"
          aria-label={`Replay ${title}`}
        >
          <RotateCcw strokeWidth={1.5} className="size-4" />
        </button>
      </div>
      <p className="type-body">{title}</p>
    </div>
  )
}
