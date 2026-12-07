import { cn } from "cn"

// One decision, as the app draws it (whyspace-app components/decisions/decision-card.tsx, SlipPaper): a paper
// slip with its top right corner folded down, ● Decided or ○ Open, the decision in serif.

// The folded flap over the cut corner: the corner's underside, with a hairline on all three sides so it reads as
// paper, not a hole. Drawn in a 30 box and scaled to the flap's size.
function Flap() {
  return (
    <svg aria-hidden viewBox="0 0 30 30" className="pointer-events-none absolute top-0 right-0 size-(--decision-fold)">
      <path d="M0.5 0.5 V25 Q0.5 29.5 5 29.5 H29.5 Z" className="fill-muted stroke-border" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function DecisionSlip({
  text = "Launch the beta on March 3.",
  from = "From a designer's AI chat",
  open,
  className,
}: {
  text?: string
  from?: string
  open?: boolean
  className?: string
}) {
  return (
    <div className={cn("relative w-72 min-w-0 text-left", className)}>
      {/* The cut and the flap are always the same size, or the edge stops short of the fold. */}
      <div className="flex flex-col rounded-2xl border bg-paper p-4 pr-10 decision-fold">
        <span className={cn("flex items-center gap-1.5 type-label", open ? "text-muted-foreground" : "text-primary")}>
          {open ? "○ Open" : "● Decided"}
        </span>
        <p className="mt-2 type-heading">{text}</p>
        <p className="mt-2.5 type-label font-normal text-muted-foreground">{from}</p>
      </div>
      <Flap />
    </div>
  )
}
