"use client"
// The homepage's scroll story. The stage stays put while you scroll through it, and the scroll plays it:
// decisions said in scattered AI chats tumble in, gather into a grid of decisions, land in Whyspace as the rows of
// one drawn list of the team's decisions (Keller, Dec 10: a concept picture, not a screenshot), and agents point
// at the rows they read from, one stopping on the decision it would go against. With Reduce motion on, it
// shows the last frame and doesn't pin.
import { useEffect, useRef, useState } from "react"
import { ArrowUp } from "lucide-react"
import { cn } from "cn"
import Image from "next/image"
import { Wash, mixHex } from "@/components/brand/paint"
import { PaintedFill } from "@/components/brand/painted-fill"
import { TOOL_MARKS } from "@/lib/tool-marks"
import { ToolMark } from "@/components/tool-mark"
import { ChatHead } from "@/components/story/tool-snippet"
import { WhyspaceIcon } from "@/components/brand/logo"
import { DECISIONS, type StoryDecision } from "@/components/story/data"
import { WASH_SOFT_BOTTOM, WASH_SOFT_TOP } from "@/components/story/layout"

// The list of the team's decisions, drawn at RECORD_W x RECORD_H: the box its rows sit in (left edge and width), each
// row's height, and where the first one starts under the list's title. Rows are in the order of DECISIONS.
const WIN_W = 480
const LIST = { x: 12, w: 456, top: 76 }
const ROW_H = 52
const ROWS: [number, number][] = DECISIONS.map((_, i) => [LIST.top + i * ROW_H, ROW_H])
const WIN_H = LIST.top + DECISIONS.length * ROW_H + 16
// Room on each side of the list for the two agents' chats on a wide screen.
const SIDE = 372

// Below this width the stage is laid out for a phone (Tailwind's md).
const PHONE = 768

// Where the lowest of the story's rows ends, with a little room under it.
const LAST_ROW = WIN_H

const CARD_W = 264
const CARD_H = 172

type Pose = { x: number; y: number; r: number; s: number }

// Where each card tumbles, as parts of the screen from its middle, and how far it's turned.
const SCATTER: [number, number, number][] = [
  [-0.4, -0.2, -14],
  [-0.2, 0.06, 9],
  [0.03, -0.02, -7],
  [0.4, -0.22, 16],
  [-0.36, 0.31, 11],
  [-0.1, 0.33, -12],
  [0.17, 0.28, 6],
  [0.38, 0.12, -18],
]

// The highest and lowest of those, to spread a phone's cards over the room it has.
const FY = [Math.min(...SCATTER.map((c) => c[1])), Math.max(...SCATTER.map((c) => c[1]))]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const out = (t: number) => 1 - Math.pow(1 - t, 3)
const mix = (a: Pose, b: Pose, t: number): Pose => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
  r: a.r + (b.r - a.r) * t,
  s: a.s + (b.s - a.s) * t,
})

// `under`: where each line of copy ends, from the top of the stage. A phone's lines run to three or four rows, so
// its pictures are laid out in the room below them.
function poses(vw: number, vh: number, under: number[]) {
  const small = vw < PHONE
  const cols = small ? 2 : 4
  const rows = DECISIONS.length / cols
  const below = (i: number) => (under[i] ?? vh * 0.3) + 20
  // The grid, in the middle of the screen under the line of copy.
  const gs = Math.min(
    1,
    (vw - 48 - (cols - 1) * 16) / (cols * CARD_W),
    small ? (vh - 20 - below(1)) / (rows * CARD_H + (rows - 1) * 24) : (vh * 0.5) / (rows * CARD_H),
  )
  const gap = 24 * gs
  const gw = cols * CARD_W * gs + (cols - 1) * gap
  const gh = rows * CARD_H * gs + (rows - 1) * gap
  const gy = small ? below(1) + gh / 2 - vh / 2 : vh * 0.1
  // The list: whole, with room for a chat on each side on a wide screen. On a phone it fills the width, as tall
  // as fits under the line of copy.
  const ws = small ? Math.min((vw - 24) / WIN_W, (vh - 12 - below(2)) / LAST_ROW) : Math.min((vw - 48) / (WIN_W + SIDE * 2), (vh * 0.64) / WIN_H, 1.1)
  const wx = 0
  const wy = small ? below(2) + (WIN_H * ws) / 2 - vh / 2 : vh * 0.115
  // A phone's last line is longer than the one before it, so the window moves down to make room for it.
  const sink = small ? Math.max(0, (under[3] ?? 0) - (under[2] ?? 0)) : 0
  // Where a phone's cards tumble: between the line of copy and the bottom of the screen.
  const TUMBLE = 0.72
  const high = below(0) + (CARD_H * TUMBLE) / 2
  const low = vh - 8 - (CARD_H * TUMBLE) / 2
  return {
    ws,
    wx,
    wy,
    sink,
    cards: DECISIONS.map((_, i) => {
      const c = i % cols,
        r = Math.floor(i / cols)
      const [fx, fy, rot] = SCATTER[i]
      const scatter: Pose = small
        ? { x: fx * vw * 0.8, y: high + ((fy - FY[0]) / (FY[1] - FY[0])) * (low - high) - vh / 2, r: rot, s: TUMBLE }
        : { x: fx * vw, y: fy * vh + vh * 0.06, r: rot, s: 1.25 }
      const start: Pose = { x: scatter.x + vw * 0.75, y: scatter.y + vh * 0.9, r: rot * 2.6 + 24, s: scatter.s * 1.5 }
      const grid: Pose = {
        x: -gw / 2 + (c + 0.5) * CARD_W * gs + c * gap,
        y: gy - gh / 2 + (r + 0.5) * CARD_H * gs + r * gap,
        r: 0,
        s: gs,
      }
      // In the window each card becomes its own row of the table: it settles over the row at the window's size
      // while its shape stretches into the row's (see draw), and the row's words take over.
      const [top, h] = ROWS[i]
      const win: Pose = {
        x: wx + (-WIN_W / 2 + LIST.x + LIST.w / 2) * ws,
        y: wy + (-WIN_H / 2 + top + h / 2) * ws,
        r: 0,
        s: ws,
      }
      return { start, scatter, grid, win }
    }),
  }
}

// What's said on screen, and the part of the story each line belongs to.
const LINES: [number, number, string][] = [
  [-0.2, 0.25, "Your team decides things all day in siloed AI tools."],
  [0.29, 0.53, "Whyspace catches each decision as it’s made."],
  [0.57, 0.77, "And keeps them in one place."],
  [0.8, 2, "So every agent starts from what your team decided."],
]

// How the scroll plays the story. At the normal pace one unit of the story takes PACE screens of scrolling, and
// while a line of copy is fully up it plays SLOW times slower (HOLDS: the stretch between its fade in and fade
// out), so there's time to read it without stopping what moves. The fades between lines keep the normal pace.
const PACE = 4.2
const SLOW = 2
const HOLDS: [number, number][] = [
  [0, 0.215],
  [0.325, 0.495],
  [0.605, 0.735],
  [0.835, 1],
]
// How a line of copy fills in: it starts at GRAY, each word takes SOFT words' worth of the fill to darken (so
// the edge is soft), and the whole line is dark after FILL of its hold.
const GRAY = 0.2
const SOFT = 1.6
const FILL = 0.7
// Screens scrolled against story progress at each change of pace.
const KNOTS = (() => {
  const k: [number, number][] = [[0, 0]]
  let d = 0,
    p = 0
  for (const [a, b] of HOLDS) {
    if (a > p) {
      d += (a - p) * PACE
      k.push([d, a])
    }
    d += (b - a) * PACE * SLOW
    k.push([d, b])
    p = b
  }
  if (p < 1) k.push([d + (1 - p) * PACE, 1])
  return k
})()
// How many screens the stage stays pinned for.
const LENGTH = KNOTS[KNOTS.length - 1][0]
// Story progress after scrolling this many screens into the section (below 0 while it's still coming up).
function progress(d: number) {
  if (d <= 0) return d / PACE
  for (let i = 1; i < KNOTS.length; i++) {
    const [d1, p1] = KNOTS[i]
    if (d <= d1) {
      const [d0, p0] = KNOTS[i - 1]
      return p0 + ((d - d0) / (d1 - d0)) * (p1 - p0)
    }
  }
  return 1
}

// Who said each card's words: a real face and a first name, never an initial (Keller, Dec 14).
const PEOPLE: Record<string, { name: string; photo: string }> = {
  PM: { name: "Priya", photo: "priya" },
  Marketer: { name: "Dana", photo: "dana" },
  Engineer: { name: "Sam", photo: "sam" },
  Designer: { name: "Maya", photo: "maya" },
}
const personOf = (d: StoryDecision) => ({ name: PEOPLE[d.role].name, photo: `/people/${PEOPLE[d.role].photo}.webp` })

// Each card is washed in its AI tool's own color, so the cards read as different tools at a glance (Keller, Dec 14):
// Claude's orange, Gemini's purple, Perplexity's teal, and a soft gray for the tools whose mark is black. `wash` is
// the pale color, like the site's own washes; the card's ground is half that and half paper.
const PAPER = "#fdfdfc"
function toolWash(tool: string) {
  const hex = TOOL_MARKS.find((t) => t.name === tool)?.hex ?? "#000000"
  const wash = mixHex(hex, PAPER, hex === "#000000" ? 0.07 : 0.22)
  return { top: mixHex(hex, wash, 0.04), wash, ground: mixHex(wash, PAPER, 0.5) }
}

// The same as the site's CardWash, in the tool's color: a pale ground with the color painted across the top.
function ToolWash({ tool, seed }: { tool: string; seed: number }) {
  const c = toolWash(tool)
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ backgroundColor: c.ground }} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-3/5 mask-b-from-20%">
        <PaintedFill color={c.top} seed={seed} radius={20} wobble={4} bleed={30} maxDpr={1} />
      </div>
    </>
  )
}

// Keeps a hyphenated word like "sign-up" on one line.
const whole = (text: string) =>
  text.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part))

function Face({ src, className }: { src: string; className?: string }) {
  return <Image src={src} alt="" width={96} height={96} unoptimized className={cn("shrink-0 rounded-full object-cover", className)} />
}

function StoryCard({ d, i }: { d: StoryDecision; i: number }) {
  const who = personOf(d)
  return (
    <div
      data-card
      className="absolute top-1/2 left-1/2 will-change-transform"
      style={{ width: CARD_W, height: CARD_H, marginLeft: -CARD_W / 2, marginTop: -CARD_H / 2 }}
    >
      <div data-shell className="relative isolate size-full overflow-hidden rounded-card border bg-paper text-left">
        <div data-wash aria-hidden className="absolute inset-0">
          <ToolWash tool={d.tool} seed={i + 2} />
        </div>
        <div data-said className="absolute inset-0 flex flex-col">
          {/* A top bar, like a chat window's: who it is, and the tool as its small mark. */}
          <span className="flex h-12 shrink-0 items-center gap-2 border-b bg-paper/70 px-5 type-label font-normal text-muted-foreground">
            <Face src={who.photo} className="size-6" />
            <span className="font-medium text-foreground">{who.name}</span>
            {d.role}
            <span className="sr-only">, in {d.tool}</span>
            <ToolMark name={d.tool} className="ml-auto size-4" />
          </span>
          <p className="px-5 pt-4 type-subhead font-normal">&ldquo;{whole(d.said)}&rdquo;</p>
        </div>
        <div data-decided className="absolute inset-0 flex flex-col p-5 opacity-0">
          <span className="type-label text-primary">● Decided</span>
          <p className="mt-2 type-heading text-balance">{d.title}</p>
          <span className="mt-auto flex items-center gap-2 type-label font-normal text-muted-foreground">
            <Face src={who.photo} className="size-5" />
            {who.name}
            <ToolMark name={d.tool} className="ml-auto size-3.5" />
          </span>
        </div>
      </div>
    </div>
  )
}

// Whyspace inside another AI tool, marked the same way as in the hero: whose chat it is, the tool's mark, and a
// gray line that says what Whyspace did there, the way a chat shows a tool step.
function AgentChat({ tool, who, ask, answer, clash, short, className, style }: { tool: string; who: string; ask: string; answer: string; clash?: boolean; short?: boolean; className?: string; style?: React.CSSProperties }) {
  const box = (
    <div data-agent className={cn("absolute w-80 overflow-hidden rounded-2xl border bg-paper text-left opacity-0", style ? "relative" : className)}>
      <ChatHead tool={tool} who={who} />
      <div className="flex flex-col gap-3 p-4 type-body">
        <div className="max-w-5/6 self-end rounded-2xl bg-muted px-3.5 py-2 text-pretty">{ask}</div>
        <span className={cn("w-fit type-label font-normal", clash ? "text-destructive" : "text-muted-foreground")}>
          {clash ? "Goes against a decision" : "Read from Whyspace"}
        </span>
        <p className="text-pretty">{answer}</p>
        {!short && (
          <div className="flex items-center justify-between rounded-xl border px-3 py-2 text-muted-foreground">
            Reply
            <span className="grid size-6 place-items-center rounded-full bg-foreground text-paper">
              <ArrowUp strokeWidth={1.5} className="size-3.5" />
            </span>
          </div>
        )}
      </div>
    </div>
  )
  // Placed by `style` (beside its row), its own box stays free for the transform the scroll gives it.
  return style ? (
    <div className={cn("absolute w-80", className)} style={style}>
      {box}
    </div>
  ) : (
    box
  )
}

// The two chats that read from the list: one plans from a decision, one stops before going against one.
const AGENTS = [
  { tool: "ChatGPT", who: "Marketer", ask: "Write the pricing page intro.", answer: "The free plan keeps three projects, so I’ll lead with that.", row: 4 },
  { tool: "Codex", who: "Engineer", ask: "Add a phone number field to sign-up.", answer: "Before I do: your team decided sign-up asks for email only. Change that, or keep it?", clash: true, row: 1 },
]
// Where each chat's middle sits beside the list, and where its dotted line meets its row.
const rowMid = (row: number) => LIST.top + row * ROW_H + ROW_H / 2

// Each agent's line, from its row in the list out to the edge of its chat (the first chat is on the left).
const flowEnds = (i: number): [number, number, number] => {
  const y = rowMid(AGENTS[i].row)
  return i === 0 ? [LIST.x, -SIDE + 320, y] : [LIST.x + LIST.w, WIN_W + SIDE - 320, y]
}
const flowPath = (i: number) => {
  const [x0, x1, y] = flowEnds(i)
  return `M${x0} ${y} L${x1} ${y}`
}


// The team's decisions as one list: a drawing of the idea, not the app's screen. The cards land on its rows (the
// covers lift as they do), and the rows the agents read light up when they arrive.
function Record() {
  return (
    <div className="relative size-full rounded-card border bg-paper" role="img" aria-label="Every decision your team made, in one list">
      <div className="absolute inset-x-6 top-6 flex items-center gap-2.5">
        <WhyspaceIcon flat className="size-7" />
        <p className="type-heading">Your team’s decisions</p>
      </div>
      {AGENTS.map((a, i) => (
        <span
          key={a.tool}
          data-hit={i}
          aria-hidden
          className={cn("absolute rounded-lg", a.clash ? "bg-rose-wash" : "bg-leaf-wash")}
          style={{ left: LIST.x, top: LIST.top + a.row * ROW_H + 2, width: LIST.w, height: ROW_H - 4, opacity: 0 }}
        />
      ))}
      {DECISIONS.map((d, i) => (
        <div
          key={d.title}
          aria-hidden
          className={cn("absolute flex items-center gap-3 px-3", i > 0 && "border-t")}
          style={{ left: LIST.x, top: LIST.top + i * ROW_H, width: LIST.w, height: ROW_H }}
        >
          <span className="h-6 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: toolWash(d.tool).wash }} />
          <span className="type-label text-primary">●</span>
          <span className="truncate type-body">{d.title}</span>
          <ToolMark name={d.tool} className="ml-auto size-3.5 opacity-70" />
        </div>
      ))}
      {ROWS.map(([top, h], i) => (
        <span key={i} data-row aria-hidden className="absolute bg-paper" style={{ left: LIST.x, top: top + 1, width: LIST.w, height: h - 2 }} />
      ))}
    </div>
  )
}

export function ScrollStory({ still }: { still?: number }) {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [calm, setCalm] = useState(false)

  useEffect(() => {
    const sec = section.current,
      st = stage.current
    if (!sec || !st) return
    const reduce = matchMedia("(prefers-reduced-motion: reduce)")
    const cards = [...st.querySelectorAll<HTMLElement>("[data-card]")].map((el) => ({
      el,
      shell: el.querySelector<HTMLElement>("[data-shell]")!,
      wash: el.querySelector<HTMLElement>("[data-wash]")!,
      said: el.querySelector<HTMLElement>("[data-said]")!,
      decided: el.querySelector<HTMLElement>("[data-decided]")!,
      z: "",
      m: -1,
    }))
    const lines = [...st.querySelectorAll<HTMLElement>("[data-line]")]
    const words = lines.map((l) => [...l.querySelectorAll<HTMLElement>("[data-word]")])
    const agents = [...st.querySelectorAll<HTMLElement>("[data-agent]")]
    const rows = [...st.querySelectorAll<HTMLElement>("[data-row]")]
    const hits = [...st.querySelectorAll<HTMLElement>("[data-hit]")]
    const win = st.querySelector<HTMLElement>("[data-window]")!
    const over = st.querySelector<HTMLElement>("[data-agents]")!
    const near = st.querySelector<HTMLElement>("[data-near]")!
    const copy = st.querySelector<HTMLElement>("[data-lines]")!
    const lay = () => {
      const under = lines.map((l) => copy.offsetTop + l.offsetHeight)
      // A phone's two chats start under their line, and shrink if the screen is too short for both.
      const top = under[under.length - 1] + 20
      near.style.top = `${top}px`
      near.style.scale = String(Math.min(1, (st.clientHeight - top - 12) / Math.max(near.offsetHeight, 1)))
      return poses(st.clientWidth, st.clientHeight, under)
    }
    let P = lay()
    let frame = 0
    let lastP = NaN
    let inView = false
    let flowsRunning = false
    // The lines into the chats flow from the list, and a dot runs along each, so the chats are seen drawing from it.
    // They stay paused until the section is in view and the agents have appeared, so SVG dash repaints never run offscreen.
    const flows = reduce.matches
      ? []
      : [
          ...[...st.querySelectorAll<SVGPathElement>("[data-flow]")].map((el) => {
            const a = el.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: -18 }], { duration: 700, iterations: Infinity })
            a.pause()
            return a
          }),
          ...[...st.querySelectorAll<HTMLElement>("[data-bead]")].map((el, i) => {
            const [x0, x1, y] = flowEnds(i)
            const at = (u: number, s: number) => `translate(${x0 + (x1 - x0) * u}px, ${y}px) scale(${s})`
            const a = el.animate(
              [
                { transform: at(0, 0.3) },
                { transform: at(0.2, 1), offset: 0.2 },
                { transform: at(1, 0.5) },
              ],
              { duration: 1400, delay: i * 500, iterations: Infinity, easing: "ease-in" },
            )
            a.pause()
            return a
          }),
        ]
    const syncFlows = (p: number) => {
      const want = inView && p > 0.78
      if (want === flowsRunning) return
      flowsRunning = want
      flows.forEach((a) => (want ? a.play() : a.pause()))
    }
    const seen = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting
      syncFlows(Number.isNaN(lastP) ? 0 : lastP)
    })
    seen.observe(sec)

    const draw = () => {
      frame = 0
      const rect = sec.getBoundingClientRect()
      const sh = Math.max(st.offsetHeight, 1)
      // Skip work while scrolled well above or below the section once its boundary state is painted.
      if (!Number.isNaN(lastP) && (rect.top > sh * 1.2 || rect.bottom < -sh * 0.2)) {
        syncFlows(lastP)
        return
      }
      const screens = -rect.top / sh
      const p = reduce.matches ? 1 : still !== undefined ? Math.min(still, 1) : progress(screens)
      syncFlows(p)
      if (p === lastP) return
      lastP = p
      cards.forEach((card, i) => {
        const { el, shell, wash, said, decided } = card
        const k = P.cards[i]
        const d = i * 0.012
        const a = out(clamp((p + 0.14 - d) / 0.3))
        const b = ease(clamp((p - 0.25 - d) / 0.2))
        const c = ease(clamp((p - 0.56 - d * 0.5) / 0.18))
        // Into the table it first flies over its row, then stretches into it using scaleX/scaleY (GPU-only,
        // avoiding per-frame layout reflows and ResizeObserver repaints on the inner CardWash).
        const pose = mix(mix(mix(k.start, k.scatter, a), k.grid, b), k.win, ease(clamp(c / 0.55)))
        const drift = (1 - b) * (p - 0.1)
        const m = ease(clamp((c - 0.45) / 0.4))
        const sx = pose.s * (1 + ((LIST.w - CARD_W) / CARD_W) * m)
        const sy = pose.s * (1 + ((ROWS[i][1] - 2 - CARD_H) / CARD_H) * m)
        el.style.transform = `translate(${pose.x - drift * 320}px, ${pose.y - drift * 160}px) rotate(${pose.r + drift * 14}deg) scale(${sx}, ${sy})`
        const z = c > 0 ? "3" : "2"
        if (card.z !== z) {
          card.z = z
          el.style.zIndex = z
        }
        if (card.m !== m) {
          card.m = m
          shell.style.borderRadius = m === 0 ? "" : `calc(var(--radius-card) * ${1 - m})`
          shell.style.borderColor = m === 0 ? "" : `color-mix(in srgb, var(--color-border) ${(1 - m) * 100}%, transparent)`
          wash.style.opacity = String(1 - m)
        }
        const land = clamp((c - 0.85) / 0.15)
        el.style.opacity = String(1 - land)
        rows[i].style.opacity = String(1 - land)
        const f = clamp((p - 0.37 - d) / 0.07)
        const words = 1 - clamp(c / 0.3)
        said.style.opacity = String(1 - clamp(f * 2))
        decided.style.opacity = String(clamp(f * 2 - 1) * words)
      })
      const w = out(clamp((p - 0.5) / 0.14))
      win.style.opacity = String(w)
      const down = P.sink * ease(clamp((p - 0.79) / 0.05))
      win.style.transform = `translate(-50%, -50%) translate(${P.wx}px, ${P.wy + down + (1 - w) * 60}px) scale(${P.ws * (0.94 + 0.06 * w)})`
      over.style.transform = `translate(-50%, -50%) translateY(${P.wy}px) scale(${P.ws})`
      agents.forEach((el, n) => {
        const i = n % AGENTS.length
        const t = out(clamp((p - 0.8 - i * 0.08) / 0.07))
        el.style.opacity = String(t)
        el.style.transform = `translateY(${(1 - t) * 28}px) scale(${0.94 + 0.06 * t})`
      })
      // The row each agent reads lights up as its chat arrives, and its dotted line draws in.
      hits.forEach((el) => {
        el.style.opacity = String(out(clamp((p - 0.8 - Number(el.dataset.hit) * 0.08) / 0.07)))
      })
      lines.forEach((el, i) => {
        const [from, to] = LINES[i]
        const t = Math.min(clamp((p - from) / 0.035), clamp((to - p) / 0.035))
        el.style.opacity = String(t)
        el.style.transform = `translateY(${(1 - t) * (p < from + 0.05 ? 14 : -14)}px)`
        // Each line comes up gray and fills in word by word, at about reading pace, over the first part of the
        // stretch it's held for, so it's whole well before the next one comes.
        const [a, b] = HOLDS[i]
        const u = clamp((p - a) / ((b - a) * FILL))
        const n = words[i].length
        words[i].forEach((w, j) => {
          w.style.opacity = String(GRAY + (1 - GRAY) * clamp((u * (n + SOFT) - j) / SOFT))
        })
      })
    }
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const size = () => {
      P = lay()
      lastP = NaN
      setCalm(reduce.matches)
      ask()
    }
    size()
    // The lines of copy change height when their font arrives.
    document.fonts.ready.then(size)
    addEventListener("scroll", ask, { passive: true })
    addEventListener("resize", size)
    reduce.addEventListener("change", size)
    return () => {
      seen.disconnect()
      removeEventListener("scroll", ask)
      removeEventListener("resize", size)
      reduce.removeEventListener("change", size)
      cancelAnimationFrame(frame)
      flows.forEach((a) => a.cancel())
    }
  }, [still])

  return (
    <section
      ref={section}
      className={cn("relative", calm || still !== undefined ? "h-svh" : null)}
      style={calm || still !== undefined ? undefined : { height: `${(LENGTH + 1) * 100}svh` }}
    >
      <div ref={stage} className="sticky top-0 isolate h-svh overflow-hidden">
        <Wash color="apricot" corner="top-left" seed={5} className={WASH_SOFT_TOP} />
        <Wash color="sky" corner="bottom-right" seed={9} className={WASH_SOFT_BOTTOM} />
        <div data-lines className="absolute inset-x-0 top-[14svh] z-10 px-page">
          {LINES.map(([, , text]) => (
            <p key={text} data-line className="absolute inset-x-0 mx-auto max-w-5xl px-6 text-center type-display-xl text-balance opacity-0">
              {text.split(" ").map((w, j, all) => (
                <span key={j} data-word>
                  {w}
                  {j < all.length - 1 && " "}
                </span>
              ))}
            </p>
          ))}
        </div>
        <div data-window className="absolute top-1/2 left-1/2 z-1 opacity-0" style={{ width: WIN_W, height: WIN_H }}>
          <Record />
        </div>
        <div data-agents className="pointer-events-none absolute top-1/2 left-1/2 z-5 max-md:hidden" style={{ width: WIN_W, height: WIN_H }}>
          <svg aria-hidden className="absolute top-0 left-0 overflow-visible" width={WIN_W} height={WIN_H} fill="none">
            {AGENTS.map((a, i) => (
              <path
                key={a.tool}
                data-hit={i}
                data-flow
                d={flowPath(i)}
                className={a.clash ? "stroke-destructive" : "stroke-primary"}
                strokeOpacity={0.6}
                strokeWidth={2}
                strokeDasharray="2 7"
                strokeLinecap="round"
                style={{ opacity: 0 }}
              />
            ))}
          </svg>
          {/* A decision on its way from the list into the chat, again and again while the line is up. */}
          {AGENTS.map((a, i) => (
            <span
              key={a.tool}
              data-hit={i}
              data-bead
              aria-hidden
              className={cn("absolute -top-1.25 -left-1.25 size-2.5 rounded-full motion-reduce:hidden", a.clash ? "bg-destructive" : "bg-primary")}
              style={{ opacity: 0, transform: `translate(${flowEnds(i)[0]}px, ${flowEnds(i)[2]}px)` }}
            />
          ))}
          <AgentChat short {...AGENTS[0]} className="-translate-y-1/2" style={{ left: -SIDE, top: rowMid(AGENTS[0].row) }} />
          <AgentChat short {...AGENTS[1]} className="-translate-y-1/2" style={{ right: -SIDE, top: rowMid(AGENTS[1].row) }} />
        </div>
        {/* On a phone the two chats sit over the table at their own size, one under the other. */}
        <div data-near className="pointer-events-none absolute inset-x-4 top-[38svh] z-5 flex origin-top flex-col gap-3 md:hidden">
          <AgentChat short {...AGENTS[0]} className="relative mr-8 w-auto" />
          <AgentChat short {...AGENTS[1]} className="relative ml-8 w-auto" />
        </div>
        {DECISIONS.map((d, i) => (
          <StoryCard key={d.title} d={d} i={i} />
        ))}
      </div>
    </section>
  )
}
