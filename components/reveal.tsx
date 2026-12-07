"use client"
// Scroll reveal (design system motion): the element waits hidden and rises in, blooms or lands once it
// scrolls into view. Order staggers siblings by 90 ms. The look is in globals.css ([data-reveal]).
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

export function Reveal({
  kind = "rise",
  order = 0,
  className,
  style,
  children,
}: {
  kind?: "rise" | "bloom" | "land"
  order?: number
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const seen = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.reveal = "in"
          seen.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    seen.observe(el)
    return () => seen.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      data-reveal=""
      data-reveal-kind={kind}
      className={className}
      style={{ "--reveal-order": order, ...style } as CSSProperties}
    >
      {children}
    </div>
  )
}
