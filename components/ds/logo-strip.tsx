import { cn } from "cn"
import { TOOL_MARKS } from "@/lib/tool-marks"
import { ToolMark } from "@/components/tool-mark"

// The AI tools Whyspace works with, looping sideways and fading at both ends.
export function LogoStrip({ className }: { className?: string }) {
  const marks = [...TOOL_MARKS, ...TOOL_MARKS]
  return (
    <div className={cn("overflow-hidden edge-fade", className)}>
      <ul className="flex w-max animate-marquee items-center">
        {marks.map((m, i) => (
          <li key={i} aria-hidden={i >= TOOL_MARKS.length} className="flex items-center gap-3 px-8">
            <ToolMark name={m.name} className="size-7" />
            <span className="type-prose font-medium whitespace-nowrap">{m.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
