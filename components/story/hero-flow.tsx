"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUp } from "lucide-react"
import { cn } from "cn"
import { DecisionSlip } from "@/components/ds/decision-slip"
import { AppMark } from "@/components/story/app"
import { ChatHead } from "@/components/story/tool-snippet"

// The hero's flow, on a loop: a decision is said in one AI tool, Whyspace logs it, it lands in the app, and
// another teammate's agent in another tool reads it. The app picture is passed in (a real screenshot, see
// app-shot.tsx) and listens to the stage's marks: data-landed makes room for the new decision.
// Everything is drawn at FLOW_W x FLOW_H, so wrap it in <Fit>.

export const FLOW_W = 1560
export const FLOW_H = 864
/** Where the app window sits on the stage: at its top, so the card's padding alone sets the sky above it. */
export const FLOW_WINDOW = { left: 148, top: 0 }

// When each mark turns on, in milliseconds from the start of a loop.
const STEPS = ["said", "logged", "flying", "landed", "asked", "read", "answered"] as const
const AT = [900, 2000, 2900, 3500, 5200, 6300, 7300]
const REST = 12000
const GAP = 900

type Step = (typeof STEPS)[number]
// One class list per mark, spelled out so Tailwind sees them.
const SHOW: Record<Exclude<Step, "flying" | "landed">, string> = {
  said: "group-data-said/flow:translate-y-0 group-data-said/flow:opacity-100",
  logged: "group-data-logged/flow:translate-y-0 group-data-logged/flow:opacity-100",
  asked: "group-data-asked/flow:translate-y-0 group-data-asked/flow:opacity-100",
  read: "group-data-read/flow:translate-y-0 group-data-read/flow:opacity-100",
  answered: "group-data-answered/flow:translate-y-0 group-data-answered/flow:opacity-100",
}
const HIDDEN = "translate-y-2 opacity-0 transition-all duration-500 ease-settle"

/** Whyspace's mark inside another tool: what it just did there. */
function Did({ children, on }: { children: React.ReactNode; on: keyof typeof SHOW }) {
  return (
    <span className={cn("flex w-fit items-center gap-2 rounded-full bg-leaf-wash py-1.5 pr-3.5 pl-3 type-label", HIDDEN, SHOW[on])}>
      <AppMark className="h-3" />
      {children}
    </span>
  )
}

function ToolChat({
  tool,
  who,
  ask,
  did,
  answer,
  on,
  className,
}: {
  tool: string
  who: string
  ask: string
  did: string
  answer: string
  on: [keyof typeof SHOW, keyof typeof SHOW, keyof typeof SHOW]
  className?: string
}) {
  return (
    <div className={cn("w-80 overflow-hidden rounded-2xl border bg-paper text-left", className)}>
      <ChatHead tool={tool} who={who} />
      <div className="flex min-h-44 flex-col gap-3 p-4 type-body">
        <div className={cn("max-w-5/6 self-end rounded-2xl bg-muted px-3.5 py-2", HIDDEN, SHOW[on[0]])}>{ask}</div>
        <Did on={on[1]}>{did}</Did>
        <p className={cn(HIDDEN, SHOW[on[2]])}>{answer}</p>
      </div>
      <div className="mx-4 mb-4 flex items-center justify-between rounded-xl border px-3 py-2 type-body text-muted-foreground">
        Reply
        <span className="grid size-6 place-items-center rounded-full bg-foreground text-paper">
          <ArrowUp strokeWidth={1.5} className="size-3.5" />
        </span>
      </div>
    </div>
  )
}

// The two tools on either side of Whyspace: where it's said, and where another teammate's agent reads it.
function Said({ className }: { className?: string }) {
  return (
    <ToolChat
      tool="Claude"
      who="Product manager"
      ask="Okay, let's lock March 3 for the beta."
      did="Logged to Whyspace"
      answer="Logged. The beta launches on March 3."
      on={["said", "logged", "logged"]}
      className={className}
    />
  )
}
function Read({ className }: { className?: string }) {
  return (
    <ToolChat
      tool="Gemini"
      who="Marketer"
      ask="Draft the launch email."
      did="Read from Whyspace"
      answer="The beta launches March 3, so I'll schedule it for that morning."
      on={["asked", "read", "answered"]}
      className={className}
    />
  )
}

/** The same flow for a phone, top to bottom and finished: said in one tool, in Whyspace, read in another. */
export function HeroFlowSteps({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn("group/flow mx-auto flex max-w-sm flex-col items-center gap-3", className)}
      data-said=""
      data-logged=""
      data-landed=""
      data-asked=""
      data-read=""
      data-answered=""
    >
      <Said className="w-full" />
      <span aria-hidden className="h-5 w-px bg-foreground/25" />
      {children}
      <span aria-hidden className="h-5 w-px bg-foreground/25" />
      <Read className="w-full" />
    </div>
  )
}

export function HeroFlow({
  children,
  land,
  still,
  className,
}: {
  children: React.ReactNode
  /** Where the decision lands in the app picture, in stage units. */
  land: { x: number; y: number }
  /** Hold the last frame (for a picture of it, and for people who asked for less motion). */
  still?: boolean
  className?: string
}) {
  // How many marks are on. Before the page wakes up it shows the finished flow.
  const [n, setN] = useState<number>(STEPS.length)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (still || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // #step=3 holds the flow at one step, to take a picture of it.
    const hold = location.hash.match(/step=(\d)/)
    const timers: ReturnType<typeof setTimeout>[] = []
    // `soon` brings the first loop's marks forward so its first one shows almost at once.
    const run = (soon = 0) => {
      setN(0)
      AT.forEach((ms, i) => timers.push(setTimeout(() => setN(i + 1), GAP + ms - soon)))
      timers.push(setTimeout(() => run(), GAP + REST - soon))
    }
    // It starts once the bottom of the picture is on screen (Keller, Dec 9): on a short window the chats sit
    // below the fold, so it waits at its first frame until a little scroll brings them up. Brought up by a
    // scroll, it starts the moment it's fully shown, even while the scroll is still gliding (Keller, Dec 10),
    // instead of after the pause the first load keeps for the picture to fade in.
    const seen = () => (root.current?.getBoundingClientRect().bottom ?? 0) <= innerHeight
    const look = (scrolled: boolean) => {
      if (!seen()) return false
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onScroll)
      run(scrolled ? GAP + AT[0] - 150 : 0)
      return true
    }
    const onScroll = () => look(true)
    const wait = () => {
      setN(0)
      if (look(false)) return
      addEventListener("scroll", onScroll, { passive: true })
      addEventListener("resize", onScroll)
    }
    if (hold) timers.push(setTimeout(() => setN(+hold[1])))
    else wait()
    return () => {
      timers.forEach(clearTimeout)
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onScroll)
    }
  }, [still])

  const on = (s: Step) => (n > STEPS.indexOf(s) ? "" : undefined)
  const flying = n === 3
  const landed = n > 3

  return (
    <div
      ref={root}
      className={cn("group/flow relative", className)}
      style={{ width: FLOW_W, height: FLOW_H }}
      data-said={on("said")}
      data-logged={on("logged")}
      data-landed={on("landed")}
      data-asked={on("asked")}
      data-read={on("read")}
      data-answered={on("answered")}
    >
      <div className="absolute" style={FLOW_WINDOW}>
        {children}
      </div>
      <Said className="absolute bottom-5 left-0" />
      <Read className="absolute right-0 bottom-5" />
      {/* The decision on its way from the chat into Whyspace. */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-10 origin-top-left ease-settle"
        style={{
          transform: landed ? `translate(${land.x}px, ${land.y}px) scale(0.7)` : `translate(28px, ${FLOW_H - 425}px) scale(${flying ? 0.85 : 0.6})`,
          opacity: flying ? 1 : 0,
          transitionProperty: "transform, opacity",
          transitionDuration: landed ? "900ms, 300ms" : flying ? "500ms, 300ms" : "0ms, 0ms",
          transitionDelay: landed ? "0ms, 600ms" : "0ms",
        }}
      >
        <DecisionSlip text="Launch the beta on March 3" from="Product manager · Claude" />
      </div>
    </div>
  )
}
