"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowUp, ChevronDown, Plus } from "lucide-react"
import { cn } from "cn"
import { DecisionSlip } from "@/components/ds/decision-slip"
import { AppMark } from "@/components/story/app"
import { photoOf } from "@/components/story/tool-snippet"
import { ToolMark } from "@/components/tool-mark"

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
// A chat window rising into place once it can be seen.
const COMES_UP = "translate-y-8 opacity-0 transition-[opacity,translate] duration-700 ease-settle group-data-up/flow:translate-y-0 group-data-up/flow:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100"

/** Whyspace's mark inside another tool: what it just did there. */
function Did({ children, on }: { children: React.ReactNode; on: keyof typeof SHOW }) {
  return (
    <span className={cn("flex w-fit items-center gap-2 rounded-full bg-leaf-wash py-1.5 pr-3.5 pl-3 type-label", HIDDEN, SHOW[on])}>
      <AppMark className="h-3" />
      {children}
    </span>
  )
}

type Look = "claude" | "chatgpt"

/** The person whose chat it is, at the top right, where these tools show who's signed in. */
function Person({ who }: { who: string }) {
  return (
    <span className="ml-auto flex items-center gap-2 type-label text-muted-foreground">
      {who}
      <Image src={photoOf(who)} alt="" width={48} height={48} unoptimized className="size-6 shrink-0 rounded-full object-cover" />
    </span>
  )
}

/** A chat in an AI tool, drawn the way that tool looks (Keller, Dec 13): Claude's warm paper, its serif replies and
 *  its rust send button; ChatGPT's white page, gray bubble and round black send button. */
function ToolChat({
  look,
  who,
  ask,
  did,
  answer,
  on,
  className,
}: {
  look: Look
  who: string
  ask: string
  did: string
  answer: string
  on: [keyof typeof SHOW, keyof typeof SHOW, keyof typeof SHOW]
  className?: string
}) {
  const claude = look === "claude"
  return (
    <div
      data-chat=""
      className={cn(
        "w-80 overflow-hidden rounded-2xl border text-left",
        claude ? "border-claude-line bg-claude-paper" : "bg-paper",
        className,
      )}
    >
      <div className="flex h-11 items-center gap-1.5 px-4 type-body">
        {claude ? (
          <>
            <ToolMark name="Claude" className="size-4" />
            <span className="font-serif font-medium">Claude</span>
          </>
        ) : (
          <>
            <span className="font-medium">ChatGPT</span>
            <ChevronDown strokeWidth={1.5} className="size-3.5 text-muted-foreground" />
          </>
        )}
        <span className="sr-only">, </span>
        <Person who={who} />
      </div>
      <div className="flex min-h-40 flex-col gap-3 px-4 pt-1 pb-4 type-body">
        <div className={cn("max-w-5/6 self-end rounded-2xl px-3.5 py-2", claude ? "bg-claude-bubble" : "rounded-3xl bg-chatgpt-bubble", HIDDEN, SHOW[on[0]])}>
          {ask}
        </div>
        <Did on={on[1]}>{did}</Did>
        <p className={cn(claude && "font-serif", HIDDEN, SHOW[on[2]])}>{answer}</p>
        {claude && <ToolMark name="Claude" className={cn("size-4", HIDDEN, SHOW[on[2]])} />}
      </div>
      {claude ? (
        <div className="mx-3 mb-3 flex flex-col gap-2 rounded-xl border border-claude-line bg-paper px-3 pt-2.5 pb-2 type-body">
          <span className="text-muted-foreground">Reply to Claude…</span>
          <span className="flex items-center justify-between">
            <Plus strokeWidth={1.5} className="size-4 text-muted-foreground" />
            <span className="grid size-6 place-items-center rounded-md bg-claude-send text-paper">
              <ArrowUp strokeWidth={1.5} className="size-3.5" />
            </span>
          </span>
        </div>
      ) : (
        <div className="mx-3 mb-3 flex items-center gap-2 rounded-full border px-3 py-1.5 type-body text-muted-foreground">
          <Plus strokeWidth={1.5} className="size-4" />
          Ask anything
          <span className="ml-auto grid size-7 place-items-center rounded-full bg-foreground text-paper">
            <ArrowUp strokeWidth={1.5} className="size-4" />
          </span>
        </div>
      )}
    </div>
  )
}

// The two tools on either side of Whyspace: where it's said, and where another teammate's agent reads it.
function Said({ className }: { className?: string }) {
  return (
    <ToolChat
      look="claude"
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
      look="chatgpt"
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
export function HeroFlowSteps({ children, onPaint, className }: { children: React.ReactNode; onPaint?: boolean; className?: string }) {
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
      <Said className={cn("w-full", onPaint && "shadow-on-paint")} />
      <span aria-hidden className="h-5 w-px bg-foreground/25" />
      <div className={cn("w-full rounded-window", onPaint && "shadow-on-paint")}>{children}</div>
      <span aria-hidden className="h-5 w-px bg-foreground/25" />
      <Read className={cn("w-full", onPaint && "shadow-on-paint")} />
    </div>
  )
}

export function HeroFlow({
  children,
  land,
  still,
  onPaint,
  className,
}: {
  children: React.ReactNode
  /** On the painting (the homepage hero): the window and the chats take a soft shadow to stand out from it. */
  onPaint?: boolean
  /** Where the decision lands in the app picture, in the picture's own units. (Worked out here, not by the page:
   *  this file's constants are only references on the server, so FLOW_WINDOW there is undefined.) */
  land: { x: number; y: number }
  /** Hold the last frame (for a picture of it, and for people who asked for less motion). */
  still?: boolean
  className?: string
}) {
  // How many marks are on. Before the page wakes up it shows the finished flow.
  const [n, setN] = useState<number>(STEPS.length)
  // Whether the two chats are up. They wait out of sight until they can be seen.
  const [up, setUp] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (still || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // #step=3 holds the flow at one step, to take a picture of it.
    const hold = location.hash.match(/step=(\d)/)
    const timers: ReturnType<typeof setTimeout>[] = []
    let started = false
    let visible = true
    const clearTimers = () => {
      timers.forEach(clearTimeout)
      timers.length = 0
    }
    // `soon` brings the first loop's marks forward so its first one shows almost at once.
    const run = (soon = 0) => {
      clearTimers()
      if (!visible) return
      setN(0)
      AT.forEach((ms, i) => timers.push(setTimeout(() => setN(i + 1), GAP + ms - soon)))
      timers.push(setTimeout(() => run(), GAP + REST - soon))
    }
    // The two chats come up as soon as they can be seen, most of the way into the window (Keller, Dec 13), and the
    // flow plays once they're up. Pause timers when scrolled out of view and resume on return.
    const seen = () => {
      const chat = root.current?.querySelector("[data-chat]")?.getBoundingClientRect()
      return !!chat && chat.top + chat.height * 0.6 <= innerHeight
    }
    const look = (scrolled: boolean) => {
      if (!seen()) return false
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onScroll)
      started = true
      setUp(true)
      run(scrolled ? GAP + AT[0] - 900 : 0)
      return true
    }
    const onScroll = () => look(true)
    const wait = () => {
      setN(0)
      if (look(false)) return
      addEventListener("scroll", onScroll, { passive: true })
      addEventListener("resize", onScroll)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (!started) return
      if (visible) {
        if (timers.length === 0) run()
      } else {
        clearTimers()
      }
    })
    if (root.current) io.observe(root.current)
    if (hold)
      timers.push(
        setTimeout(() => {
          setUp(true)
          setN(+hold[1])
        }),
      )
    else wait()
    return () => {
      io.disconnect()
      clearTimers()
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
      data-up={up || still ? "" : undefined}
    >
      <div className={cn("absolute rounded-window", onPaint && "shadow-on-paint")} style={FLOW_WINDOW}>
        {children}
        {onPaint && <div aria-hidden className="pointer-events-none absolute inset-0 rounded-window shine-on-paint" />}
      </div>
      <Said className={cn("absolute bottom-5 left-0", COMES_UP, onPaint && "shadow-on-paint")} />
      <Read className={cn("absolute right-0 bottom-5 delay-150", COMES_UP, onPaint && "shadow-on-paint")} />
      {/* The decision on its way from the chat into Whyspace. It comes up just clear of the chat's top, so it never
          covers Claude's header (Keller, Dec 13), then flies into the app. */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-10 origin-top-left ease-settle"
        style={{
          transform: landed ? `translate(${FLOW_WINDOW.left + land.x}px, ${FLOW_WINDOW.top + land.y}px) scale(0.7)` : `translate(28px, ${FLOW_H - 462}px) scale(${flying ? 0.85 : 0.6})`,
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
