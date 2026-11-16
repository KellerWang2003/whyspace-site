import { cn } from "cn"
import { ICON_MARK, ICON_RADIUS, ICON_VIEWBOX, LOCKUPS, MARK_D } from "./logo-paths"

// The Whyspace logo, static versions of the app's components/brand/logo.tsx.
// Beside the name is the lockup for the landing header and footer.
const FOREST = "#40542E"
const PAPER = "#FDFDFC"

/** The app icon: the paper mark on the forest tile. */
export function WhyspaceIcon({ className }: { className?: string }) {
  return (
    <svg viewBox={ICON_VIEWBOX} role="img" aria-label="Whyspace" className={cn("block size-10 shrink-0", className)}>
      <rect x={-40} y={-40} width={680} height={680} rx={ICON_RADIUS} fill={FOREST} />
      <path transform={ICON_MARK} d={MARK_D} fill={PAPER} fillRule="evenodd" />
    </svg>
  )
}

/** The app icon and the name. `stacked` is the main one; `beside` is for the landing header and footer. */
export function WhyspaceLockup({
  variant = "beside",
  className,
}: {
  variant?: keyof typeof LOCKUPS
  className?: string
}) {
  const l = LOCKUPS[variant]
  return (
    <svg
      viewBox={l.vb}
      role="img"
      aria-label="Whyspace"
      className={cn("block h-auto shrink-0", variant === "stacked" ? "w-32" : "w-36", className)}
    >
      <g transform={l.icon}>
        <rect x={-40} y={-40} width={680} height={680} rx={ICON_RADIUS} fill={FOREST} />
        <path transform={ICON_MARK} d={MARK_D} fill={PAPER} fillRule="evenodd" />
      </g>
      <path transform={l.wordT} d={l.word} fill={FOREST} />
    </svg>
  )
}
