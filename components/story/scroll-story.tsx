"use client"
// The homepage's scroll story. The stage stays put while you scroll through it, and the scroll plays it:
// decisions said in scattered AI chats tumble in, gather into a grid of decisions, land in Whyspace as rows of
// its real Decisions table (a screenshot, see app-shot.tsx), and agents read from it. With Reduce motion on, it
// shows the last frame and doesn't pin.
import { useEffect, useRef, useState } from "react"
import { ArrowUp } from "lucide-react"
import { cn } from "cn"
import { CardWash, Wash } from "@/components/brand/paint"
import { ToolMark } from "@/components/tool-mark"
import { ChatHead } from "@/components/story/tool-snippet"
import { AppMark } from "@/components/story/app"
import { AppShot, SHOT_H as WIN_H, SHOT_W as WIN_W } from "@/components/story/app-shot"
import { DECISIONS, type StoryDecision } from "@/components/story/data"
import { WASH_SOFT_BOTTOM, WASH_SOFT_TOP } from "@/components/story/layout"

// The table in decisions.webp: its rows' left edge and width, where a decision's words start, and each of the
// story's decisions' row (top and height), in the order of DECISIONS.
const TABLE = { x: 278, w: 936, text: 429 }
const ROWS: [number, number][] = [
  [319, 49],
  [470, 51],
  [368, 51],
  [419, 51],
  [152, 51],
  [203, 51],
  [572, 51],
  [521, 51],
]

// A phone has no room for the whole window at a size you can read, so it shows this much of the table across its
// screen (the thread, the decision and its mark) and lets the rest of the window run off both edges.
const NEAR = { x: 262, w: 600 }
// Below this width the stage is laid out for a phone (Tailwind's md).
const PHONE = 768

// Where the lowest of the story's rows ends, with a little room under it.
const LAST_ROW = Math.max(...ROWS.map(([top, h]) => top + h)) + 12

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
  // The window: whole on a wide screen. On a phone it's near enough to read, shifted so NEAR is what shows, and as
  // tall as fits the story's rows on the screen; the rest of it runs off the bottom.
  const ws = small ? Math.min(vw / NEAR.w, (vh - 12 - below(2)) / LAST_ROW) : Math.min((vw - 48) / WIN_W, (vh * 0.64) / WIN_H, 1.1)
  const wx = small ? (WIN_W / 2 - (NEAR.x + NEAR.w / 2)) * ws : 0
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
      // In the window each card shrinks onto its own row of the table, where the row's words take over.
      const [top, h] = ROWS[i]
      const fit = (h - 8) / CARD_H
      const win: Pose = {
        x: wx + (-WIN_W / 2 + TABLE.text + (CARD_W * fit) / 2) * ws,
        y: wy + (-WIN_H / 2 + top + h / 2) * ws,
        r: 0,
        s: fit * ws,
      }
      return { start, scatter, grid, win }
    }),
  }
}

// What's said on screen, and the part of the story each line belongs to.
const LINES: [number, number, string][] = [
  [-0.2, 0.25, "Your team decides things all day, in their own chats no one else sees."],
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

function StoryCard({ d, i }: { d: StoryDecision; i: number }) {
  return (
    <div
      data-card
      className="absolute top-1/2 left-1/2 will-change-transform"
      style={{ width: CARD_W, height: CARD_H, marginLeft: -CARD_W / 2, marginTop: -CARD_H / 2 }}
    >
      <div className="relative isolate size-full overflow-hidden rounded-card border bg-paper text-left">
        <CardWash color={d.color} seed={i + 2} />
        <div data-said className="absolute inset-0 flex flex-col p-5">
          <span className="flex items-center gap-2 type-label font-normal text-muted-foreground">
            {d.role}&apos;s AI chat
            <ToolMark name={d.tool} className="ml-auto size-4" />
          </span>
          <p className="mt-3 type-subhead font-normal">&ldquo;{d.said}&rdquo;</p>
        </div>
        <div data-decided className="absolute inset-0 flex flex-col p-5 opacity-0">
          <span className="type-label text-primary">● Decided</span>
          <p className="mt-2 type-heading text-balance">{d.title}</p>
          <span className="mt-auto flex items-center gap-2 type-label font-normal text-muted-foreground">
            {d.role}
            <ToolMark name={d.tool} className="ml-auto size-3.5" />
          </span>
        </div>
      </div>
    </div>
  )
}

// Whyspace inside another AI tool, marked the same way as in the hero: whose chat it is, the tool's mark, and a
// chip with the w for what Whyspace did there.
function AgentChat({ tool, who, ask, answer, clash, short, className }: { tool: string; who: string; ask: string; answer: string; clash?: boolean; short?: boolean; className?: string }) {
  return (
    <div data-agent className={cn("absolute w-80 overflow-hidden rounded-2xl border bg-paper text-left opacity-0", className)}>
      <ChatHead tool={tool} who={who} />
      <div className="flex flex-col gap-3 p-4 type-body">
        <div className="max-w-5/6 self-end rounded-2xl bg-muted px-3.5 py-2">{ask}</div>
        <span className={cn("flex w-fit items-center gap-2 rounded-full py-1.5 pr-3.5 pl-3 type-label", clash ? "bg-rose-wash text-destructive" : "bg-leaf-wash")}>
          <AppMark className={cn("h-3", clash && "fill-destructive")} />
          {clash ? "Goes against a decision" : "Read from Whyspace"}
        </span>
        <p>{answer}</p>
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
}

// The two chats that read from the table: one plans from a decision, one stops before going against one.
const AGENTS = [
  { tool: "ChatGPT", who: "Marketer", ask: "Write the pricing page intro.", answer: "The free plan keeps three projects, so I’ll lead with that." },
  { tool: "Codex", who: "Engineer", ask: "Add a phone number field to sign-up.", answer: "Before I do: your team decided sign-up asks for email only. Change that, or keep it?", clash: true },
]

export function ScrollStory({ still }: { still?: number }) {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [calm, setCalm] = useState(false)

  useEffect(() => {
    const sec = section.current,
      st = stage.current
    if (!sec || !st) return
    const reduce = matchMedia("(prefers-reduced-motion: reduce)")
    const cards = [...st.querySelectorAll<HTMLElement>("[data-card]")]
    const lines = [...st.querySelectorAll<HTMLElement>("[data-line]")]
    const agents = [...st.querySelectorAll<HTMLElement>("[data-agent]")]
    const rows = [...st.querySelectorAll<HTMLElement>("[data-row]")]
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

    const draw = () => {
      frame = 0
      const screens = -sec.getBoundingClientRect().top / Math.max(st.offsetHeight, 1)
      const p = reduce.matches ? 1 : still !== undefined ? Math.min(still, 1) : progress(screens)
      cards.forEach((el, i) => {
        const k = P.cards[i]
        const d = i * 0.012
        const a = out(clamp((p + 0.14 - d) / 0.3))
        const b = ease(clamp((p - 0.25 - d) / 0.2))
        const c = ease(clamp((p - 0.56 - d * 0.5) / 0.18))
        const pose = mix(mix(mix(k.start, k.scatter, a), k.grid, b), k.win, c)
        // While scattered they keep drifting up and over, so the scroll always moves something.
        const drift = (1 - b) * (p - 0.1)
        el.style.transform = `translate(${pose.x - drift * 320}px, ${pose.y - drift * 160}px) rotate(${pose.r + drift * 14}deg) scale(${pose.s})`
        el.style.zIndex = String(c > 0 ? 3 : 2)
        // Landing, the card gives way to its row: the row's cover lifts as the card fades.
        const land = clamp((c - 0.6) / 0.4)
        el.style.opacity = String(1 - land)
        rows[i].style.opacity = String(1 - land)
        const f = clamp((p - 0.37 - d) / 0.07)
        el.querySelector<HTMLElement>("[data-said]")!.style.opacity = String(1 - clamp(f * 2))
        el.querySelector<HTMLElement>("[data-decided]")!.style.opacity = String(clamp(f * 2 - 1))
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
      lines.forEach((el, i) => {
        const [from, to] = LINES[i]
        const t = Math.min(clamp((p - from) / 0.035), clamp((to - p) / 0.035))
        el.style.opacity = String(t)
        el.style.transform = `translateY(${(1 - t) * (p < from + 0.05 ? 14 : -14)}px)`
      })
    }
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const size = () => {
      P = lay()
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
      removeEventListener("scroll", ask)
      removeEventListener("resize", size)
      reduce.removeEventListener("change", size)
      cancelAnimationFrame(frame)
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
              {text}
            </p>
          ))}
        </div>
        <div data-window className="absolute top-1/2 left-1/2 z-1 opacity-0" style={{ width: WIN_W, height: WIN_H }}>
          <AppShot shot="decisions" alt="Whyspace: every decision of a project in one table">
            {ROWS.map(([top, h], i) => (
              <span key={i} data-row aria-hidden className="absolute bg-paper" style={{ left: TABLE.x, top: top + 1, width: TABLE.w, height: h - 2 }} />
            ))}
          </AppShot>
        </div>
        <div data-agents className="pointer-events-none absolute top-1/2 left-1/2 z-5 max-md:hidden" style={{ width: WIN_W, height: WIN_H }}>
          <AgentChat {...AGENTS[0]} className="-bottom-12 -left-24" />
          <AgentChat {...AGENTS[1]} className="-right-24 -bottom-12" />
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
