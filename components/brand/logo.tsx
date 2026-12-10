import { useId } from "react"
import { cn } from "cn"
import { MARK_FLAT, PAINT_BOX, WORD } from "./logo-art"
import paintForest from "./logo-paint-forest.webp"
import paintPaper from "./logo-paint-paper.webp"

// The Whyspace logo (painted w, Dec 3 2026), static versions of the app's components/brand/logo.tsx.
// - WhyspaceIcon: the app icon, look L: the paper w on the forest tile.
// - WhyspaceLockup: the app icon and the name. Beside the name is for the landing header and footer.
// The mark is a painted picture. At 32 px and under it draws as the flat trace so it stays crisp: the app measures
// that, the site says so with `flat`. Size everything with a width class; the height follows the artwork.
const FOREST = "#40542E"
const PAPER = "#FDFDFC"

// Geometry, in the 310-unit tile space. The mark's middle, and its optical nudge: 4 right and 5 down in a 310 box.
const [PX, PY, PW, PH] = PAINT_BOX
const MID = [155.9, 155.0]
const NUDGE = [4 / 310, 5 / 310]
const placeIn = (scale: number) =>
  `translate(${155 + 310 * NUDGE[0]} ${155 + 310 * NUDGE[1]}) scale(${scale}) translate(${-MID[0]} ${-MID[1]})`

// L is the app icon; dark is the lockup's tile on a dark ground.
const LOOKS = {
  L: { fill: FOREST, tone: "paper", scale: 1.19 },
  dark: { fill: PAPER, tone: "forest", scale: 1.19 },
} as const
type Look = keyof typeof LOOKS

/** The 310 tile: round corners (31% of the side), a paper grain, the mark nudged to its optical middle. */
function Tile({ look, flat }: { look: Look; flat: boolean }) {
  const id = "ws-paper-" + useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const l = LOOKS[look]
  return (
    <>
      {!flat && (
        <defs>
          <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={3} seed={7} result="n" />
            <feColorMatrix
              in="n"
              type="matrix"
              values="0 0 0 0 0.5  0 0 0 0 0.48  0 0 0 0 0.44  0 0 0 -0.45 0.2"
              result="g"
            />
            <feComposite in="g" in2="SourceGraphic" operator="in" result="gi" />
            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="gi" />
            </feMerge>
          </filter>
        </defs>
      )}
      <rect
        x={1.5}
        y={1.5}
        width={307}
        height={307}
        rx={95.5}
        fill={l.fill}
        filter={flat ? undefined : `url(#${id})`}
      />
      <g transform={placeIn(l.scale)}>
        {flat ? (
          <path d={MARK_FLAT} fill={l.tone === "paper" ? PAPER : FOREST} fillRule="evenodd" />
        ) : (
          <image
            href={(l.tone === "paper" ? paintPaper : paintForest).src}
            x={PX}
            y={PY}
            width={PW}
            height={PH}
            preserveAspectRatio="none"
          />
        )}
      </g>
    </>
  )
}

/** The app icon tile. Pass `flat` when it draws 32 px wide or less. */
export function WhyspaceIcon({ flat = false, className }: { flat?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 310 310" role="img" aria-label="Whyspace" className={cn("block size-10 shrink-0", className)}>
      <Tile look="L" flat={flat} />
    </svg>
  )
}

// Lockups: the 310 tile at 150 with the name. Stacked: the name 0.2 icon below, 3.15 icons wide.
// Beside: 0.24 icon gap, the name 2.81 icons wide, top of the h to baseline centered on the icon.
const ICON_AT = 150 / 310
const LOCKUPS = {
  stacked: { vb: "0 0 420 272", icon: `translate(135 0) scale(${ICON_AT})`, word: "translate(1.96 249.23) scale(0.9375)" },
  beside: { vb: "0 0 605 150", icon: `scale(${ICON_AT})`, word: "translate(181.14 111.5) scale(0.957)" },
} as const

/** The app icon and the name. `beside` is for the landing header and footer. On a dark ground use tone "paper".
 *  Pass `flat` when its icon draws 32 px wide or less (a beside lockup about 130 px wide). */
export function WhyspaceLockup({
  variant = "beside",
  tone = "forest",
  flat = false,
  className,
}: {
  variant?: keyof typeof LOCKUPS
  tone?: "forest" | "paper"
  flat?: boolean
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
        <Tile look={tone === "paper" ? "dark" : "L"} flat={flat} />
      </g>
      <path transform={l.word} d={WORD} fill={tone === "paper" ? PAPER : FOREST} />
    </svg>
  )
}
