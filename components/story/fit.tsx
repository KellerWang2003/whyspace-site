"use client"
// Draws its children at one fixed size and scales the whole picture to the width it's given, so a picture of
// the app keeps its proportions on every screen.
import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "cn"

export function Fit({ width, height, className, children }: { width: number; height: number; className?: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [width])
  return (
    <div ref={box} className={cn("relative w-full", className)} style={{ aspectRatio: `${width} / ${height}` }}>
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width, height, transform: `scale(${scale || 1})`, visibility: scale ? "visible" : "hidden" }}
      >
        {children}
      </div>
    </div>
  )
}
