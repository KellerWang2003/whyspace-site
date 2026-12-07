"use client"
// Draws its children at one fixed size and scales the whole picture to the width it's given, so a picture of
// the app keeps its proportions on every screen.
import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "cn"

/** The part of a picture a phone shows: where it starts and how much of the picture's width, in its own units. */
export type Near = { x: number; w: number }

// A phone, as Tailwind's max-md.
const PHONE = "(max-width: 767.98px)"

/**
 * `near`: a whole window shrunk to a phone's width can't be read, so on a phone the picture is drawn near enough
 * to read, this part of it fills the width, and the rest runs off the sides.
 */
export function Fit({ width, height, near, className, children }: { width: number; height: number; near?: Near; className?: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState<{ scale: number; x: number } | null>(null)
  const nearX = near?.x
  const nearW = near?.w
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const phone = matchMedia(PHONE)
    const measure = () => {
      const w = el.clientWidth
      if (nearW !== undefined && nearX !== undefined && phone.matches) setFit({ scale: w / nearW, x: (-nearX * w) / nearW })
      else setFit({ scale: w / width, x: 0 })
    }
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    phone.addEventListener("change", measure)
    return () => {
      ro.disconnect()
      phone.removeEventListener("change", measure)
    }
  }, [width, nearX, nearW])
  return (
    <div
      ref={box}
      className={cn("relative aspect-(--fit) w-full", near && "max-md:aspect-(--fit-near) max-md:overflow-hidden max-md:rounded-window", className)}
      style={{ "--fit": `${width} / ${height}`, "--fit-near": near ? `${near.w} / ${height}` : undefined } as React.CSSProperties}
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width, height, transform: `translateX(${fit?.x ?? 0}px) scale(${fit?.scale ?? 1})`, visibility: fit ? "visible" : "hidden" }}
      >
        {children}
      </div>
      {near && <span aria-hidden className="pointer-events-none absolute inset-0 rounded-window border md:hidden" />}
    </div>
  )
}
