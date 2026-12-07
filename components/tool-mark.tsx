import { cn } from "cn"
import { TOOL_MARKS } from "@/lib/tool-marks"

// An AI tool's mark in its own color; a black mark draws in the text color.
export function ToolMark({ name, className }: { name: string; className?: string }) {
  const m = TOOL_MARKS.find((t) => t.name === name)
  if (!m) return null
  const black = m.hex === "#000000"
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("shrink-0", black && "fill-foreground", className)} fill={black ? undefined : m.hex}>
      <path d={m.path} fillRule={m.evenodd ? "evenodd" : undefined} />
    </svg>
  )
}
