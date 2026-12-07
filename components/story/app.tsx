import { cn } from "cn"
import { MARK_FLAT, PAINT_BOX } from "@/components/brand/logo-art"

// The mark of the app, for the story's own drawings (the chips inside other AI tools).
// Pictures of the app's screens are real screenshots: see app-shot.tsx.

/** The painted w, as the app's nav shows it: no tile. */
export function AppMark({ className }: { className?: string }) {
  const [x, y, w, h] = PAINT_BOX
  return (
    <svg viewBox={`${x} ${y} ${w} ${h}`} aria-hidden className={cn("h-4 w-auto shrink-0 fill-primary", className)}>
      <path d={MARK_FLAT} fillRule="evenodd" />
    </svg>
  )
}
