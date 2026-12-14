"use client"
// A watercolor wash painted once into a picture, then shown as that picture: copied from whyspace-app
// src/renderer/src/components/brand/painted-fill.tsx (the texture behind the app's nav and on its project cards).
// Change it there first, then copy it here. A live SVG filter repaints whenever the page around it does, and
// Safari paints filters slowly, so the wash comes out of the same filter once, at the screen's sharpness, and each
// one is kept for the visit. A browser that can't paint it into a picture keeps the live filter.
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react"
import { cn } from "cn"
import { handPath } from "@/components/brand/hand"
import { paintFilterMarkup, type PaintLevel } from "@/components/brand/paint-filter"

type Spec = { color: string; seed: number; radius: number; wobble: number; bleed: number; level: PaintLevel }

const done = new Map<string, string | null>()
const waiting = new Map<string, Promise<string | null>>()
let queue: Promise<unknown> = Promise.resolve()
const SETTLE_MS = 250
const MAX_CACHE = 80

function cacheSet(key: string, value: string | null) {
  done.set(key, value)
  if (done.size <= MAX_CACHE) return
  const oldest = done.keys().next().value
  if (oldest === undefined || oldest === key) return
  const oldUrl = done.get(oldest)
  done.delete(oldest)
  if (oldUrl) URL.revokeObjectURL(oldUrl)
}

const keyOf = (s: Spec, w: number, h: number, k: number) =>
  [s.color, s.seed, s.radius, s.wobble, s.bleed, s.level, w, h, k].join("|")

const pathOf = (s: Spec, w: number, h: number) =>
  handPath(
    [
      [-s.bleed, -s.bleed],
      [w + s.bleed, -s.bleed],
      [w + s.bleed, h + s.bleed],
      [-s.bleed, h + s.bleed],
    ],
    { seed: s.seed, radius: s.radius, wobble: s.wobble },
  )

const fillMarkup = (s: Spec, w: number, h: number) =>
  `<defs>${paintFilterMarkup("p", s.level, s.seed)}</defs><path fill="${s.color}" filter="url(#p)" d="${pathOf(s, w, h)}"/>`

const nextFrame = () =>
  new Promise<void>((r) => {
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => setTimeout(r, 0))
    else setTimeout(r, 0)
  })

function paintOnce(inner: string, w: number, h: number, k: number): Promise<string | null> {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w * k)}" height="${Math.ceil(h * k)}" viewBox="0 0 ${w} ${h}">${inner}</svg>`
  const run = async (): Promise<string | null> => {
    await nextFrame()
    const img = new Image()
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)
    await img.decode()
    const cv = document.createElement("canvas")
    cv.width = Math.ceil(w * k)
    cv.height = Math.ceil(h * k)
    const ctx = cv.getContext("2d", { willReadFrequently: true })
    if (!ctx) return null
    ctx.drawImage(img, 0, 0, cv.width, cv.height)
    // Check both near the top-left corner and the center: only treat as unpainted when both are transparent.
    try {
      const corner = ctx.getImageData(cv.width >> 3, cv.height >> 3, 1, 1).data[3]
      if (corner === 0 && ctx.getImageData(cv.width >> 1, cv.height >> 1, 1, 1).data[3] === 0) return null
    } catch {
      // It won't say: take its word.
    }
    const blob = await new Promise<Blob | null>((r) => cv.toBlob(r, "image/webp", 0.88))
    cv.width = cv.height = 0
    return blob ? URL.createObjectURL(blob) : null
  }
  const next = queue.then(run, run).catch(() => null)
  queue = next
  return next
}

/** A painted wash that fills its parent (which places it), its rough edge bleeding `bleed` past the box. */
export function PaintedFill({
  color,
  seed,
  radius,
  wobble,
  bleed,
  level = "painted",
  paint,
  maxDpr = 2,
  eager = false,
  className,
  style,
}: Partial<Spec> & {
  color: string
  seed: number
  /** Paints more than one wash: the SVG markup inside <svg> for a box w x h. `color` and `seed` still
      name the picture, so give each different painting its own. */
  paint?: (w: number, h: number) => string
  /** Caps backing resolution (1 is enough for soft background washes, 4x fewer pixels on Retina). */
  maxDpr?: number
  /** Paint on mount without waiting to approach the viewport. */
  eager?: boolean
  className?: string
  style?: CSSProperties
}) {
  const spec: Spec = { color, seed, radius: radius ?? 20, wobble: wobble ?? 4, bleed: bleed ?? 30, level }
  const box = useRef<HTMLDivElement>(null)
  const filterId = `fill-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`
  const [[w, h], setSize] = useState<[number, number]>([0, 0])
  const [near, setNear] = useState(eager)
  useEffect(() => {
    if (near) return
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: "400px 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [near])
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    let settle = 0
    let painted = false
    const ro = new ResizeObserver(([e]) => {
      const next: [number, number] = [Math.round(e.contentRect.width), Math.round(e.contentRect.height)]
      window.clearTimeout(settle)
      if (!painted && next[0] > 0) {
        painted = true
        setSize(next)
      } else settle = window.setTimeout(() => setSize(next), SETTLE_MS)
    })
    ro.observe(el)
    return () => {
      ro.disconnect()
      window.clearTimeout(settle)
    }
  }, [])
  const k = typeof window === "undefined" ? 1 : Math.min(window.devicePixelRatio || 1, maxDpr)
  const key = w > 0 ? keyOf(spec, w, h, k) + (paint ? "|custom" : "") : ""
  const [shown, setShown] = useState<{ key: string; src: string | null; fresh: boolean }>()
  const ready = done.get(key)
  const src = ready !== undefined ? ready : shown?.key === key ? shown.src : undefined
  useLayoutEffect(() => {
    if (!near || !key || done.has(key)) return
    let live = true
    let job = waiting.get(key)
    if (!job) {
      job = paintOnce(paint ? paint(w, h) : fillMarkup(spec, w, h), w, h, k).then((got) => {
        cacheSet(key, got)
        waiting.delete(key)
        return got
      })
      waiting.set(key, job)
    }
    void job.then((got) => live && setShown({ key, src: got, fresh: true }))
    return () => {
      live = false
    }
    // The key says everything the picture is painted from.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, near])

  return (
    <div ref={box} aria-hidden className={cn("pointer-events-none absolute inset-0", className)} style={style}>
      {w > 0 && src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          draggable={false}
          className={cn("absolute inset-0 size-full", shown?.key === key && shown.fresh && "animate-in fade-in duration-700")}
        />
      )}
      {w > 0 && src === null && (
        <svg
          width={w}
          height={h}
          className="absolute inset-0"
          dangerouslySetInnerHTML={{
            __html: (paint ? paint(w, h) : fillMarkup(spec, w, h)).replaceAll('id="p', `id="${filterId}`).replaceAll("url(#p", `url(#${filterId}`),
          }}
        />
      )}
    </div>
  )
}
