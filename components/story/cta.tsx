"use client"
import Link from "next/link"
import { ArrowRight, Download } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"

// The two buttons that end the hero and the page. On a landing page they can play: where the pointer comes in,
// a drop of paint lands and spreads through the button, the download arrow dips, and the demo's arrow slides in.

// Paint spreading from where the pointer came in (--ink-x, --ink-y, set by `drop`).
function Ink({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-(--ink-y,50%) left-(--ink-x,50%) -z-1 aspect-square w-[240%] -translate-1/2 scale-0 rounded-full opacity-0 transition-[scale,opacity] duration-700 ease-settle group-hover/ink:scale-100 group-hover/ink:opacity-100 motion-reduce:hidden",
        className,
      )}
    />
  )
}

const drop = (e: React.PointerEvent<HTMLElement>) => {
  const box = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--ink-x", `${e.clientX - box.left}px`)
  e.currentTarget.style.setProperty("--ink-y", `${e.clientY - box.top}px`)
}

const INK = "group/ink relative isolate overflow-hidden transition-transform duration-300 ease-settle hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"

// On a painted ground the second button is paper, since its usual see-through gray would take the paint's color.
const ON_PAINT = { background: "var(--color-paper)" }

export function Cta({ onPaint, className }: { onPaint?: boolean; className?: string }) {
  return (
    <div className={className}>
      <div className="flex flex-wrap justify-center gap-3">
        <Button size="xl" nativeButton={false} render={<Link href="/download" />} onPointerEnter={drop} className={INK}>
          <Ink className="bg-leaf" />
          <Download strokeWidth={1.5} className="transition-transform duration-300 ease-settle group-hover/ink:translate-y-0.5" />
          Download
        </Button>
        <Button size="xl" variant="outline" nativeButton={false} render={<Link href="/demo" />} onPointerEnter={drop} className={INK} style={onPaint ? ON_PAINT : undefined}>
          <Ink className="bg-leaf-wash" />
          Request a demo
          <ArrowRight
            strokeWidth={1.5}
            className="-ml-2 w-0! opacity-0 transition-all duration-300 ease-settle group-hover/ink:ml-0 group-hover/ink:w-4.5! group-hover/ink:opacity-100"
          />
        </Button>
      </div>
    </div>
  )
}
