"use client"
// The homepage's feature cards (Keller, Dec 14). "painted": an abstract watercolor picture per feature that tells its
// story standing still, with a small animation while the card is hovered (feature-play.css). "sketch": loose drawings
// of the product on the card's wash that step through three states while hovered.
import { useEffect, useId, useRef, useState } from "react"
import "./feature-play.css"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { CardWash, type WashColor } from "@/components/brand/paint"
import { PIGMENT } from "@/components/brand/hand"
import { paintFilterMarkup } from "@/components/brand/paint-filter"
import { TOOL_MARKS } from "@/lib/tool-marks"

export type PlayLook = "sketch" | "painted"
type Key = "clash" | "context" | "who" | "versions" | "chat" | "tools"

const FEATURES: { k: Key; title: string; line: string; href: string; wash: WashColor; states: string[] }[] = [
  { k: "clash", title: "Catch misalignment", line: "Know when a new decision goes against an earlier one.", href: "/decisions", wash: "rose", states: ["A decision", "A new one", "Flagged"] },
  { k: "context", title: "Project context", line: "Every project keeps a short summary of where it stands.", href: "/projects", wash: "sky", states: ["Today", "Something changed", "Up to date"] },
  { k: "who", title: "Live activity", line: "See what each teammate and their AI are working on now.", href: "/projects", wash: "apricot", states: ["Sam", "Dana", "Maya"] },
  { k: "versions", title: "Version history", line: "See every change, and bring back any version.", href: "/decisions", wash: "lavender", states: ["Version 1", "Version 2", "Version 3"] },
  { k: "chat", title: "Team chat", line: "Talk it through, and keep what you decide.", href: "/decisions", wash: "leaf", states: ["A question", "An answer", "Decided"] },
  { k: "tools", title: "Works with your tools", line: "Connect GitHub, your meeting notes and your AI tools.", href: "/ai-tools", wash: "sky", states: ["Your tools", "Connected", "In sync"] },
]

/* ---------------------------------------------------------------- drawing kit */

type Kit = { look: PlayLook; f: string }
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"
const INK = "#1f1f1c"

const tint = (hex: string, wash: string, t: number) => {
  const n = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const a = n(hex),
    b = n(wash)
  return "#" + a.map((v, i) => Math.round(v * t + b[i] * (1 - t)).toString(16).padStart(2, "0")).join("")
}
const COLOR = {
  rose: tint(PIGMENT.rose, PIGMENT.roseWash, 0.55),
  sky: tint(PIGMENT.sky, PIGMENT.skyWash, 0.6),
  apricot: tint(PIGMENT.apricot, PIGMENT.apricotWash, 0.7),
  leaf: tint(PIGMENT.leaf, PIGMENT.leafWash, 0.55),
  lavender: tint(PIGMENT.lavender, PIGMENT.lavenderWash, 0.55),
  forest: PIGMENT.forest,
}
type Hue = keyof typeof COLOR

/** A group that moves to where it should be in this state, and fades in or out. */
function G({ x = 0, y = 0, s = 1, r = 0, on = true, delay = 0, children }: { x?: number; y?: number; s?: number; r?: number; on?: boolean; delay?: number; children: React.ReactNode }) {
  return (
    <g
      style={{
        transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`,
        transformBox: "fill-box",
        transformOrigin: "center",
        opacity: on ? 1 : 0,
        transition: `transform 700ms ${EASE} ${delay}ms, opacity 450ms ${EASE} ${delay}ms`,
      }}
    >
      {children}
    </g>
  )
}

/** A piece of paper: a card, a doc or a bubble. Sketch: paper with a hairline. Painted: a pool of color. */
function Sheet({ kit, x, y, w, h, rx = 10, hue = "sky", alert, solid }: { kit: Kit; x: number; y: number; w: number; h: number; rx?: number; hue?: Hue; alert?: boolean; solid?: boolean }) {
  if (solid && kit.look === "painted")
    return (
      <>
        <rect x={x} y={y} width={w} height={h} rx={rx} fill={PIGMENT.paper} />
        <Sheet kit={kit} x={x} y={y} w={w} h={h} rx={rx} hue={hue} alert={alert} />
      </>
    )
  if (kit.look === "sketch")
    return <rect x={x} y={y} width={w} height={h} rx={rx} fill={PIGMENT.paper} stroke={alert ? PIGMENT.rose : "var(--border)"} strokeWidth={alert ? 1.5 : 1} style={{ transition: `stroke 400ms ${EASE}` }} />
  return <rect x={x} y={y} width={w} height={h} rx={rx} fill={COLOR[alert ? "rose" : hue]} opacity={0.78} filter={`url(#${kit.f})`} style={{ mixBlendMode: "multiply", transition: `fill 500ms ${EASE}` }} />
}

/** A line of words, drawn as a bar. `grow` draws it in from the left. */
function Bar({ kit, x, y, w, grow = 1, strong, delay = 0 }: { kit: Kit; x: number; y: number; w: number; grow?: number; strong?: boolean; delay?: number }) {
  const fill = kit.look === "sketch" ? "var(--muted-foreground)" : INK
  const opacity = kit.look === "sketch" ? (strong ? 0.45 : 0.22) : strong ? 0.42 : 0.24
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={6}
      rx={3}
      fill={fill}
      opacity={opacity}
      style={{ transform: `scaleX(${grow})`, transformBox: "fill-box", transformOrigin: "left", transition: `transform 700ms ${EASE} ${delay}ms` }}
    />
  )
}

/** ● decided or ○ open, in Forest. */
const Mark = ({ x, y, open }: { x: number; y: number; open?: boolean }) => (
  <circle cx={x} cy={y} r={4} fill={open ? "none" : COLOR.forest} stroke={COLOR.forest} strokeWidth={open ? 1.5 : 0} />
)

/** A teammate's real photo. */
function Face({ x, y, r = 11, who }: { x: number; y: number; r?: number; who: string }) {
  const id = useId()
  return (
    <>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={r} />
      </clipPath>
      <image href={`/people/${who}.webp`} x={x - r} y={y - r} width={r * 2} height={r * 2} clipPath={`url(#${id})`} preserveAspectRatio="xMidYMid slice" />
      <circle cx={x} cy={y} r={r} fill="none" stroke={PIGMENT.paper} strokeWidth={2} />
    </>
  )
}

/** Typing dots that breathe. */
const Typing = ({ x, y, on }: { x: number; y: number; on: boolean }) => (
  <g style={{ opacity: on ? 1 : 0, transition: `opacity 300ms ${EASE}` }}>
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={x + i * 7} cy={y} r={2.2} fill={COLOR.forest} className="animate-breathe" style={{ animationDelay: `${i * 300}ms`, transformBox: "fill-box", transformOrigin: "center" }} />
    ))}
  </g>
)

function Tool({ name, x, y, s = 16 }: { name: string; x: number; y: number; s?: number }) {
  const m = TOOL_MARKS.find((t) => t.name === name)
  if (!m) return null
  return (
    <svg x={x - s / 2} y={y - s / 2} width={s} height={s} viewBox="0 0 24 24">
      <path d={m.path} fill={m.hex === "#000000" ? INK : m.hex} fillRule={m.evenodd ? "evenodd" : undefined} />
    </svg>
  )
}
const GITHUB =
  "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"

/* ---------------------------------------------------------------- the six pictures, by state (0, 1, 2) */

function Clash({ kit, s }: { kit: Kit; s: number }) {
  return (
    <>
      <G x={s === 2 ? -8 : 0} y={s >= 1 ? -12 : 0}>
        <Sheet kit={kit} x={50} y={46} w={180} h={42} hue="sky" />
        <Mark x={68} y={67} />
        <Bar kit={kit} x={80} y={64} w={96} strong />
        <Face x={208} y={67} r={10} who="dana" />
      </G>
      <G x={s === 2 ? 8 : 0} y={s >= 1 ? 0 : 40} on={s >= 1}>
        <Sheet kit={kit} x={50} y={86} w={180} h={42} hue="apricot" alert={s === 2} />
        <Mark x={68} y={107} open />
        <Bar kit={kit} x={80} y={104} w={84} strong />
        <Face x={208} y={107} r={10} who="sam" />
      </G>
      <G y={s === 2 ? 0 : 8} s={s === 2 ? 1 : 0.6} on={s === 2} delay={150}>
        <rect x={98} y={132} width={84} height={20} rx={10} fill={PIGMENT.roseWash} />
        <text x={140} y={146} textAnchor="middle" className="type-label" fill="#b8436c">
          Goes against
        </text>
      </G>
    </>
  )
}

function Context({ kit, s }: { kit: Kit; s: number }) {
  return (
    <>
      <G y={s >= 1 ? -4 : 0}>
        <Sheet kit={kit} x={80} y={18} w={120} h={140} rx={12} hue="sky" />
        <Bar kit={kit} x={96} y={36} w={52} strong />
        {[0, 1].map((i) => (
          <g key={i}>
            <circle cx={100} cy={63 + i * 18} r={3.5} fill={s === 2 ? COLOR.forest : "var(--muted-foreground)"} opacity={s === 2 ? 1 : 0.3} style={{ transition: `fill 400ms ${EASE} ${i * 120}ms` }} />
            <Bar kit={kit} x={110} y={60 + i * 18} w={i ? 62 : 74} />
          </g>
        ))}
        {s === 2 && <rect x={93} y={92} width={94} height={16} rx={5} fill={PIGMENT.leafWash} opacity={0.9} />}
        <circle cx={100} cy={100} r={3.5} fill="none" stroke={COLOR.forest} strokeWidth={1.5} />
        <Bar kit={kit} x={110} y={97} w={68} strong />
        <Bar kit={kit} x={96} y={124} w={80} grow={s >= 1 ? 1 : 0} />
        <Bar kit={kit} x={96} y={138} w={56} grow={s >= 1 ? 1 : 0} delay={200} />
      </G>
      <G x={s >= 1 ? 0 : 20} on={s >= 1}>
        <rect x={190} y={118} width={60} height={20} rx={10} fill={PIGMENT.paper} stroke="var(--border)" />
        <circle cx={203} cy={128} r={3} fill={COLOR.forest} />
        <text x={211} y={132} className="type-label" fill={INK}>
          {s === 2 ? "Done" : "New"}
        </text>
      </G>
    </>
  )
}

function Who({ kit, s }: { kit: Kit; s: number }) {
  const rows = [
    { who: "sam", tool: "Codex", hue: "lavender" as Hue },
    { who: "dana", tool: "Claude", hue: "apricot" as Hue },
    { who: "maya", tool: "Gemini", hue: "leaf" as Hue },
  ]
  return (
    <>
      {rows.map((r, i) => (
        <G key={r.who} x={s === i ? 10 : 0}>
          <Sheet kit={kit} x={56} y={24 + i * 44} w={168} h={36} rx={18} hue={r.hue} />
          <Face x={76} y={42 + i * 44} who={r.who} />
          <circle cx={86} cy={51 + i * 44} r={6} fill={PIGMENT.paper} />
          <Tool name={r.tool} x={86} y={51 + i * 44} s={8} />
          <Bar kit={kit} x={98} y={39 + i * 44} w={70} grow={s === i ? 1 : 0.55} strong={s === i} />
          <Typing x={190} y={42 + i * 44} on={s === i} />
        </G>
      ))}
    </>
  )
}

function Versions({ kit, s }: { kit: Kit; s: number }) {
  const hue: Hue[] = ["sky", "apricot", "lavender"]
  return (
    <>
      {[2, 1].map((d) => (
        <G key={d} x={d * 10} y={-d * 10} on={s >= 0}>
          <Sheet kit={kit} x={70} y={34} w={140} h={110} rx={12} hue={hue[Math.max(0, s - d)] ?? "sky"} solid />
        </G>
      ))}
      <G>
        <Sheet kit={kit} x={70} y={34} w={140} h={110} rx={12} hue={hue[s]} solid />
        <Face x={90} y={56} r={10} who={["priya", "sam", "dana"][s]} />
        <text x={190} y={60} textAnchor="end" className="type-label" fill={INK}>
          {`v${s + 1}`}
        </text>
        <Bar kit={kit} x={86} y={80} w={[60, 96, 96][s]} strong />
        <Bar kit={kit} x={86} y={96} w={[90, 70, 104][s]} />
        <Bar kit={kit} x={86} y={112} w={80} grow={s >= 1 ? 1 : 0} />
        <Bar kit={kit} x={86} y={128} w={50} grow={s >= 2 ? 1 : 0} />
      </G>
    </>
  )
}

function Chat({ kit, s }: { kit: Kit; s: number }) {
  return (
    <>
      <G y={s >= 1 ? -6 : 10}>
        <Face x={54} y={56} who="priya" />
        <Sheet kit={kit} x={72} y={36} w={104} h={30} rx={15} hue="sky" />
        <Bar kit={kit} x={86} y={48} w={74} />
      </G>
      <G y={s >= 1 ? -6 : 10} on={s >= 1}>
        <Face x={226} y={92} who="sam" />
        <Sheet kit={kit} x={112} y={72} w={96} h={30} rx={15} hue="apricot" />
        <Bar kit={kit} x={126} y={84} w={66} />
      </G>
      <G y={s === 2 ? 0 : 14} s={s === 2 ? 1 : 0.9} on={s === 2} delay={100}>
        <Sheet kit={kit} x={72} y={112} w={136} h={34} rx={10} hue="leaf" />
        <Mark x={90} y={129} />
        <Bar kit={kit} x={102} y={126} w={88} strong />
      </G>
    </>
  )
}

function Tools({ kit, s }: { kit: Kit; s: number }) {
  const at: { n: string; x: number; y: number }[] = [
    { n: "GitHub", x: 62, y: 44 },
    { n: "Claude", x: 218, y: 44 },
    { n: "ChatGPT", x: 46, y: 116 },
    { n: "Gemini", x: 234, y: 116 },
    { n: "Codex", x: 140, y: 150 },
  ]
  const pull = s >= 1 ? 0.18 : 0
  return (
    <>
      {at.map((t, i) => {
        const x = t.x + (140 - t.x) * pull
        const y = t.y + (84 - t.y) * pull
        return (
          <g key={t.n}>
            <line
              x1={x}
              y1={y}
              x2={140}
              y2={84}
              stroke={COLOR.forest}
              strokeWidth={1.5}
              strokeDasharray="3 5"
              style={{ opacity: s >= 1 ? 0.6 : 0, transition: `opacity 400ms ${EASE} ${i * 80}ms` }}
            />
            {s === 2 && (
              <circle r={3.5} fill={COLOR.forest}>
                <animateMotion dur="1.6s" repeatCount="indefinite" begin={`${i * 0.3}s`} path={`M140 84L${x} ${y}`} />
              </circle>
            )}
            <G x={(140 - t.x) * pull} y={(84 - t.y) * pull} delay={i * 60}>
              <Sheet kit={kit} x={t.x - 18} y={t.y - 18} w={36} h={36} rx={10} hue={(["sky", "apricot", "leaf", "lavender", "rose"] as Hue[])[i]} />
              {t.n === "GitHub" ? (
                <svg x={t.x - 8} y={t.y - 8} width={16} height={16} viewBox="0 0 24 24">
                  <path d={GITHUB} fill={INK} />
                </svg>
              ) : (
                <Tool name={t.n} x={t.x} y={t.y} />
              )}
            </G>
          </g>
        )
      })}
      <G s={s === 2 ? 1.08 : 1}>
        <image href="/brand/whyspace-icon.svg" x={116} y={60} width={48} height={48} />
      </G>
    </>
  )
}


/* ---------------------------------------------------------------- painted: abstract shapes only (Keller, Dec 14) */
// Each picture tells its whole story standing still; hovering the card only plays a small animation (feature-play.css).

/** A pool of watercolor. */
function Pool({ kit, cx, cy, r, hue, o = 0.8 }: { kit: Kit; cx: number; cy: number; r: number; hue: Hue; o?: number }) {
  return <circle cx={cx} cy={cy} r={r} fill={COLOR[hue]} opacity={o} filter={`url(#${kit.f})`} style={{ mixBlendMode: "multiply" }} />
}
/** A painted sheet. */
function Leaf({ kit, x, y, w, h, hue, o = 0.75, rx = 9 }: { kit: Kit; x: number; y: number; w: number; h: number; hue: Hue; o?: number; rx?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={rx} fill={COLOR[hue]} opacity={o} filter={`url(#${kit.f})`} style={{ mixBlendMode: "multiply" }} />
}
/** A painted line. */
function Stroke({ kit, d, hue = "lavender", w = 8 }: { kit: Kit; d: string; hue?: Hue; w?: number }) {
  // The empty rect gives the filter the whole picture to work in: a straight line's own box has no height.
  return (
    <g filter={`url(#${kit.f})`} opacity={0.8} style={{ mixBlendMode: "multiply" }}>
      <rect width={280} height={170} fill="none" />
      <path d={d} fill="none" stroke={COLOR[hue]} strokeWidth={w} strokeLinecap="round" />
    </g>
  )
}
/** A part that plays `anim` (a class in feature-play.css) while its card is hovered. */
const Play = ({ anim, origin, delay = 0, children }: { anim: string; origin?: string; delay?: number; children: React.ReactNode }) => (
  <g className={`fp ${anim}`} style={{ transformOrigin: origin, animationDelay: `${delay}ms` }}>
    {children}
  </g>
)

// Two decisions overlap, and the part where they disagree is rose. The overlap is painted as its own shape, never
// cut out of a circle, so all of its edges are soft. On hover the two push into each other and the rose grows.
function ClashArt({ kit }: { kit: Kit }) {
  return (
    <>
      <Play anim="fp-push-l">
        <Pool kit={kit} cx={114} cy={86} r={46} hue="sky" />
      </Play>
      <Play anim="fp-push-r">
        <Pool kit={kit} cx={170} cy={86} r={46} hue="apricot" />
      </Play>
      <Play anim="fp-grow" origin="142px 86px">
        <path d="M142 50A46 46 0 0 1 142 122A46 46 0 0 1 142 50Z" fill={COLOR.rose} opacity={0.95} filter={`url(#${kit.f})`} />
      </Play>
    </>
  )
}

// One doc in the middle. On hover its lines rewrite themselves, one after another.
function ContextArt({ kit }: { kit: Kit }) {
  const lines: { y: number; w: number; hue: Hue; size: number }[] = [
    { y: 46, w: 44, hue: "lavender", size: 10 },
    { y: 72, w: 62, hue: "sky", size: 7 },
    { y: 90, w: 54, hue: "sky", size: 7 },
    { y: 108, w: 60, hue: "sky", size: 7 },
    { y: 126, w: 36, hue: "sky", size: 7 },
  ]
  return (
    <>
      <Leaf kit={kit} x={96} y={20} w={88} h={130} hue="leaf" o={0.35} rx={12} />
      {lines.map((l, i) => (
        <g key={l.y} filter={`url(#${kit.f})`} opacity={0.85} style={{ mixBlendMode: "multiply" }}>
          <rect width={280} height={170} fill="none" />
          <path
            d={`M112 ${l.y}H${112 + l.w}`}
            pathLength={1}
            className="fp fp-write"
            style={{ animationDelay: `${i * 140}ms` }}
            fill="none"
            stroke={COLOR[l.hue]}
            strokeWidth={l.size}
            strokeLinecap="round"
          />
        </g>
      ))}
    </>
  )
}

// Teammates as painted circles, each with a live dot on its top right that flashes on hover.
function WhoArt({ kit }: { kit: Kit }) {
  const team: { x: number; hue: Hue }[] = [
    { x: 66, hue: "apricot" },
    { x: 140, hue: "sky" },
    { x: 214, hue: "leaf" },
  ]
  return (
    <>
      {team.map((t, i) => (
        <g key={t.x}>
          <Pool kit={kit} cx={t.x} cy={90} r={32} hue={t.hue} />
          <circle cx={t.x + 24} cy={66} r={10} fill={PIGMENT.paper} />
          <Play anim="fp-blink" delay={i * 260}>
            <Pool kit={kit} cx={t.x + 24} cy={66} r={7} hue="forest" o={0.9} />
          </Play>
        </g>
      ))}
    </>
  )
}

// The same shape again and again, older ones fading, and a line that brings the first one back.
function VersionsArt({ kit }: { kit: Kit }) {
  return (
    <>
      <Stroke kit={kit} d="M214 66C200 22 92 20 74 62" hue="lavender" w={6} />
      <Stroke kit={kit} d="M66 52L74 64L86 56" hue="lavender" w={6} />
      {[0, 1, 2, 3].map((i) => (
        <Play key={i} anim="fp-wave" origin={`${74 + i * 46}px 104px`} delay={(3 - i) * 140}>
          <Pool kit={kit} cx={74 + i * 46} cy={104} r={30} hue="lavender" o={0.25 + i * 0.22} />
        </Play>
      ))}
    </>
  )
}

// Two people talk it through, and what they decided is kept below.
function ChatArt({ kit }: { kit: Kit }) {
  return (
    <>
      <Play anim="fp-bob">
        <path d="M66 26h76a18 18 0 0 1 18 18v14a18 18 0 0 1-18 18H96l-16 14V76H66a18 18 0 0 1-18-18V44a18 18 0 0 1 18-18z" fill={COLOR.sky} opacity={0.8} filter={`url(#${kit.f})`} style={{ mixBlendMode: "multiply" }} />
      </Play>
      <Play anim="fp-bob" delay={300}>
        <path d="M136 58h76a18 18 0 0 1 18 18v14a18 18 0 0 1-18 18h-12v14l-16-14h-48a18 18 0 0 1-18-18V76a18 18 0 0 1 18-18z" fill={COLOR.apricot} opacity={0.8} filter={`url(#${kit.f})`} style={{ mixBlendMode: "multiply" }} />
      </Play>
      <Play anim="fp-pop" origin="140px 146px" delay={500}>
        <Leaf kit={kit} x={98} y={132} w={84} h={28} hue="leaf" o={0.85} rx={8} />
      </Play>
    </>
  )
}

/** A painted tile on a paper base, so overlaps under it stay clean. */
const Tile = ({ kit, x, y, hue, size = 34 }: { kit: Kit; x: number; y: number; hue: Hue; size?: number }) => (
  <>
    <rect x={x - size / 2} y={y - size / 2} width={size} height={size} rx={size * 0.26} fill={PIGMENT.paper} />
    <Leaf kit={kit} x={x - size / 2} y={y - size / 2} w={size} h={size} hue={hue} o={0.85} rx={size * 0.26} />
  </>
)

// Works with your tools (Keller picked the dock, Dec 14): your tools sit in a row on one strip, and one more drops in.
function ToolsDock({ kit }: { kit: Kit }) {
  const row: Hue[] = ["sky", "rose", "lavender", "apricot"]
  return (
    <>
      <Leaf kit={kit} x={34} y={96} w={212} h={52} hue="leaf" o={0.4} rx={16} />
      {row.map((hue, i) => (
        <Play key={i} anim="fp-bob" delay={i * 120}>
          <Tile kit={kit} x={56 + i * 42} y={122} hue={hue} />
        </Play>
      ))}
      <Play anim="fp-drop">
        <Tile kit={kit} x={224} y={56} hue="leaf" />
      </Play>
    </>
  )
}

const ABSTRACT: Record<string, (p: { kit: Kit }) => React.ReactNode> = { clash: ClashArt, context: ContextArt, who: WhoArt, versions: VersionsArt, chat: ChatArt, tools: ToolsDock }

const PICTURES = { clash: Clash, context: Context, who: Who, versions: Versions, chat: Chat, tools: Tools }

/* ---------------------------------------------------------------- one card */

// Every loop starts and ends at rest, so on leaving, each running loop goes back to its start or on to its end,
// whichever is nearer, and then stops. Coming back before it's done carries the loops on from where they are.
function settle(card: HTMLElement): Promise<unknown> {
  const runs = card.getAnimations({ subtree: true }).flatMap((a) => {
    const timing = a.effect?.getComputedTiming()
    const time = Number(a.currentTime ?? 0)
    const delay = Number(timing?.delay ?? 0)
    const length = Number(timing?.duration ?? 0)
    if (!a.effect || !length || time < delay) {
      // Still waiting out its delay, so still at rest: hold it there.
      a.pause()
      a.currentTime = 0
      return []
    }
    const at = (time - delay) % length
    a.effect.updateTiming({ iterations: 1 })
    a.currentTime = delay + at
    a.updatePlaybackRate(at / length < 0.5 ? -1.5 : 1.5)
    return [a.finished.catch(() => null)]
  })
  return Promise.all(runs)
}
function resume(card: HTMLElement) {
  for (const a of card.getAnimations({ subtree: true })) {
    a.effect?.updateTiming({ iterations: Infinity })
    a.updatePlaybackRate(1)
    a.play()
  }
}

function Card({ f, look }: { f: (typeof FEATURES)[number]; look: PlayLook }) {
  const [s, setS] = useState(0)
  const [over, setOver] = useState(false)
  // `playing` stays on after the pointer leaves, until the loops have eased back to rest.
  const [playing, setPlaying] = useState(false)
  const card = useRef<HTMLAnchorElement>(null)
  const inside = useRef(false)
  const id = useId().replaceAll(":", "")

  // The sketch plays its states while the card is hovered; the painted pictures play their own animation in CSS.
  useEffect(() => {
    if (!over || look !== "sketch") return
    const t = setInterval(() => setS((v) => (v + 1) % 3), 1500)
    return () => clearInterval(t)
  }, [over, look])

  const Abstract = ABSTRACT[f.k]
  const Sketch = PICTURES[f.k]
  return (
    <Link
      ref={card}
      href={f.href}
      onPointerEnter={() => {
        inside.current = true
        setOver(true)
        if (look === "sketch") setS(1)
        if (playing && card.current) resume(card.current)
        setPlaying(true)
      }}
      onPointerLeave={() => {
        inside.current = false
        setOver(false)
        setS(0)
        if (!card.current) return setPlaying(false)
        settle(card.current).then(() => {
          if (!inside.current) setPlaying(false)
        })
      }}
      className={cn("fp-card group relative isolate flex h-full min-h-108 flex-col overflow-hidden rounded-card bg-paper p-7", playing && "fp-on")}
    >
      {look === "sketch" && (
        <div aria-hidden className="absolute inset-x-3 top-3 -z-10 h-62 overflow-hidden rounded-card-inner">
          <CardWash color={f.wash} seed={f.k.length + 2} className="h-full" />
        </div>
      )}
      <div className="grid flex-1 place-items-center pb-6">
        <svg viewBox="0 0 280 170" className="h-44 w-72 overflow-visible" aria-hidden>
          {look === "painted" && <defs dangerouslySetInnerHTML={{ __html: paintFilterMarkup(id, "painted", f.k.length + 3) }} />}
          {look === "painted" ? <Abstract kit={{ look, f: id }} /> : <Sketch kit={{ look, f: id }} s={s} />}
        </svg>
      </div>
      <p className="type-title">{f.title}</p>
      <p className="mt-2 type-subhead font-normal text-muted-foreground">{f.line}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 type-body font-medium">
        Learn more
        <ArrowRight strokeWidth={1.5} className="size-4 transition-transform duration-200 ease-settle group-hover:translate-x-1" />
      </span>
    </Link>
  )
}

export function FeaturePlay({ look }: { look: PlayLook }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {FEATURES.map((f) => (
        <Card key={f.k} f={f} look={look} />
      ))}
    </div>
  )
}

