"use client"
// What Bobbin is for (Keller, Dec 14): it's morning for Dana and the middle of the night for you, so the picture is
// cut in two, hard, with no blend: Dana at her desk in her study on the left, you asleep in your dark bedroom on the
// right. Over the cut runs one plain chat: her question on the left, your Bobbin's answer on the right with the
// decision it answered from, then her thanks. It plays once as
// it scrolls into view and again when it comes back. Every message lands in a place kept for it, so nothing moves
// or grows while you read. A phone stacks the two halves, day over night. Reduce motion shows it all at once.
//
// Two looks to compare on localhost (Keller, Dec 14): `cut` (one picture, cut down the middle, the default) and
// `apart` (two pictures side by side with a gap). /?bobbin=apart shows the second.
import Image from "next/image"
import { useEffect, useRef, useSyncExternalStore } from "react"
import { ArrowUpRight } from "lucide-react"
import { cn } from "cn"
import { BobbinFace, MINE } from "@/components/story/bobbin-face"
import { Fit } from "@/components/story/fit"

type Look = "cut" | "apart"

// The two rooms, painted in the site's people style (Keller, Dec 14: a lake made no sense behind a desk and a bed):
// Dana's study in the morning and your bedroom at night, each with its window.
function Room({ time, className }: { time: "day" | "night"; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/paintings/room-${time}.webp`}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
      className={cn("pointer-events-none absolute inset-0 -z-10 size-full object-cover", className)}
    />
  )
}

// The two people (the app's illustrations/people style): Dana at her desk, you asleep, each cut out of its paper.
function Person({ who, className }: { who: "dana" | "you"; className?: string }) {
  const src = who === "dana" ? "/paintings/dana-desk.webp" : "/paintings/you-asleep.webp"
  const size = who === "dana" ? { width: 622, height: 760 } : { width: 1518, height: 560 }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" {...size} loading="lazy" decoding="async" draggable={false} className={cn("pointer-events-none select-none", className)} />
}

/** Where someone is: their name, whether they're online, and the time there. */
function Where({ name, city, time, online, className }: { name: string; city: string; time: string; online?: boolean; className?: string }) {
  return (
    <div className={cn("flex w-fit items-center gap-3 rounded-full bg-paper py-1.5 pr-4 pl-3.5", className)}>
      <span aria-hidden className={cn("size-2 rounded-full", online ? "bg-leaf" : "bg-muted-foreground/40")} />
      <p className="type-body">
        <span className="font-medium">{name}</span>
        <span className="text-muted-foreground"> · {city}</span>
      </p>
      <span className="type-body font-medium tabular-nums">{time}</span>
    </div>
  )
}

const Dots = () => (
  <span className="flex gap-1 py-1.5">
    {[0, 1, 2].map((i) => (
      <span key={i} className="size-1.5 rounded-full bg-muted-foreground/60 group-data-typing/night:animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
    ))}
  </span>
)

// A plain chat in its own window, like any messaging app (Keller, Dec 14): Dana's messages on the left with her
// picture, your Bobbin's on the right with its face, both in the same gray bubble. The typing dots and the message
// share one grid cell, so the message lands where the dots were.
const BUBBLE = "w-fit max-w-80 rounded-2xl bg-muted px-4 py-2.5 type-body"

function FromDana({ n, children, first, className }: { n: number; children: React.ReactNode; first?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-end gap-2", className)}>
      <span data-avatar={n} className="shrink-0 opacity-0">
        <Image src="/people/dana.webp" alt="" width={96} height={96} unoptimized className="size-8 rounded-full object-cover" />
      </span>
      <div className="grid grid-cols-1">
        <span data-typing={n} className={cn(BUBBLE, "col-start-1 row-start-1 self-end rounded-bl-md opacity-0")}>
          <Dots />
        </span>
        <div data-msg={n} className="col-start-1 row-start-1 opacity-0">
          {first && <p className="mb-1 ml-3 type-label text-muted-foreground">Dana</p>}
          <p className={cn(BUBBLE, "rounded-bl-md")}>{children}</p>
        </div>
      </div>
    </div>
  )
}

/** Your Bobbin's answer, from your side, and under it what it answered from: the decision, and when it was made.
    It never says "you" inside Dana's chat, where it would read as her (Keller, Dec 7). Its picture is Bobbin alone. */
function FromBobbin({ n, className }: { n: number; className?: string }) {
  return (
    <div className={cn("flex items-end justify-end gap-2", className)}>
      <div className="grid min-w-0 grid-cols-1 justify-items-end">
        <span data-typing={n} className={cn(BUBBLE, "col-start-1 row-start-1 self-end rounded-br-md opacity-0")}>
          <Dots />
        </span>
        <div data-msg={n} className="col-start-1 row-start-1 flex flex-col items-end opacity-0">
          <p className="mr-3 mb-1 type-label text-muted-foreground">Your Bobbin</p>
          {/* The answer, and in the same message a quiet link to the decision it answered from. */}
          <div className={cn(BUBBLE, "rounded-br-md")}>
            <p>Three. That was decided yesterday.</p>
            <p data-part className="mt-1 flex items-center gap-1 text-muted-foreground">
              See the decision
              <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4" />
            </p>
          </div>
        </div>
      </div>
      <span data-avatar={n} className="shrink-0 opacity-0">
        <BobbinFace face={MINE} joy className="size-8" />
      </span>
    </div>
  )
}

/** Three slow z's over the sleeper, drifting up while the picture plays. */
function Asleep({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none flex items-end gap-1.5 font-serif text-paper/80", className)}>
      {["text-lg", "text-2xl", "text-4xl"].map((size, i) => (
        <span key={size} data-z={i} className={cn(size, "opacity-0")}>
          z
        </span>
      ))}
    </div>
  )
}

const EASE = "cubic-bezier(.2, .8, .2, 1)"

/** Plays the chat once when half of `root` is in view, and resets it once it has left. */
function usePlay() {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = root.current
    if (!el) return
    const q = (s: string) => el.querySelector<HTMLElement>(s)!
    const all = (s: string) => [...el.querySelectorAll<HTMLElement>(s)]
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      all("[data-msg], [data-part], [data-avatar], [data-z]").forEach((e) => (e.style.opacity = "1"))
      return
    }
    let timers: number[] = []
    const at = (ms: number, f: () => void) => timers.push(window.setTimeout(f, ms))
    const show = (e: HTMLElement, from = "translateY(6px)") =>
      e.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: "none" }], { duration: 420, easing: EASE, fill: "forwards" })
    const hide = (e: HTMLElement) => e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: "forwards" })

    // One message: its typing dots, then the message from its sender's side.
    const say = (n: number, side: "left" | "right", start: number, typing = 900) => {
      at(start, () => {
        const face = el.querySelector<HTMLElement>(`[data-avatar="${n}"]`)
        if (face) show(face, "scale(.6)")
        show(q(`[data-typing="${n}"]`))
      })
      at(start + typing, () => {
        hide(q(`[data-typing="${n}"]`))
        show(q(`[data-msg="${n}"]`), `translateX(${side === "left" ? -10 : 10}px)`)
      })
    }
    // The z's rise and fade, one after another, for as long as it's in view.
    const sleep = () =>
      all("[data-z]").forEach((z, i) =>
        z.animate(
          [
            { opacity: 0, transform: "translate(0, 6px)" },
            { opacity: 1, offset: 0.3 },
            { opacity: 0, transform: "translate(8px, -18px)" },
          ],
          { duration: 2600, delay: i * 500, iterations: Infinity, easing: "ease-out" },
        ),
      )
    const play = () => {
      el.dataset.typing = ""
      const parts = all("[data-msg='2'] [data-part]")
      parts.forEach((e) => (e.style.opacity = "0"))
      sleep()
      say(1, "left", 300)
      say(2, "right", 2400, 1100)
      parts.forEach((e, i) => at(4000 + i * 450, () => show(e)))
      say(3, "left", 5300, 800)
      at(6300, () => delete el.dataset.typing)
    }
    const reset = () => {
      delete el.dataset.typing
      timers.forEach(clearTimeout)
      timers = []
      all("[data-msg], [data-typing], [data-part], [data-avatar], [data-z]").forEach((e) => {
        e.getAnimations().forEach((a) => a.cancel())
        e.style.opacity = ""
      })
    }
    let playing = false
    const seen = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.5 && !playing) {
          playing = true
          play()
        } else if (!e.isIntersecting && playing) {
          playing = false
          reset()
        }
      },
      { threshold: [0, 0.5] },
    )
    seen.observe(el)
    return () => {
      seen.disconnect()
      timers.forEach(clearTimeout)
    }
  }, [])
  return root
}

// The wide scene is laid out in a box this size, and scales to the card's width.
const BOX = { w: 1360, h: 680 }
// `apart` leaves a gap of paper between the two halves.
const GAP = 24

/** Dana's half: her morning, at her desk. */
function DayHalf() {
  return (
    <>
      <Room time="day" />
      <Where name="Dana" city="Berlin" time="09:42" online className="absolute top-8 left-8" />
      <Person who="dana" className="absolute bottom-6 left-10 h-92 w-auto" />
    </>
  )
}

/** Your half: your night, asleep. */
function NightHalf() {
  return (
    <>
      <Room time="night" />
      <Where name="You" city="San Francisco" time="00:42" className="absolute top-8 right-8" />
      <Asleep className="absolute bottom-68 left-66" />
      <Person who="you" className="absolute right-6 bottom-8 h-56 w-auto" />
    </>
  )
}

/** The conversation, one column across the cut: hers on the left, your Bobbin's on the right. */
function Conversation({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 rounded-window bg-paper p-5", className)}>
      <FromDana n={1} first>
        How many projects does the free plan keep?
      </FromDana>
      <FromBobbin n={2} className="mt-2" />
      <FromDana n={3} className="mt-2">
        Thanks. That unblocks the paywall.
      </FromDana>
    </div>
  )
}

function Wide({ look }: { look: Look }) {
  const root = usePlay()
  const half = (BOX.w - (look === "apart" ? GAP : 0)) / 2
  return (
    <div ref={root} className="group/night max-md:hidden">
      <Fit width={BOX.w} height={BOX.h}>
        <div className={cn("absolute inset-y-0 left-0 isolate overflow-hidden", look === "apart" ? "rounded-card" : "rounded-l-card")} style={{ width: half }}>
          <DayHalf />
        </div>
        {/* Your night, cut hard against her morning. */}
        <div className={cn("absolute inset-y-0 right-0 isolate overflow-hidden", look === "apart" ? "rounded-card" : "rounded-r-card")} style={{ width: half }}>
          <NightHalf />
        </div>
        <Conversation className="absolute top-24 left-1/2 w-130 -translate-x-1/2" />
      </Fit>
    </div>
  )
}

/** Where someone is, small enough for a phone's half: name, online or not, and the time. */
function WhereSmall({ name, time, online, className }: { name: string; time: string; online?: boolean; className?: string }) {
  return (
    <div className={cn("flex w-fit items-center gap-1.5 rounded-full bg-paper py-1 pr-2.5 pl-2 type-label", className)}>
      <span aria-hidden className={cn("size-1.5 rounded-full", online ? "bg-leaf" : "bg-muted-foreground/40")} />
      <span className="font-medium">{name}</span>
      <span className="text-muted-foreground tabular-nums">{time}</span>
    </div>
  )
}

// A phone keeps the desktop's picture, smaller: her room and yours side by side with the same hard cut, and the
// chat in its window under it.
function Narrow({ look }: { look: Look }) {
  const root = usePlay()
  const half = cn("relative isolate overflow-hidden", look === "apart" && "rounded-card")
  return (
    <div ref={root} className="group/night flex flex-col gap-3 md:hidden">
      <div className={cn("grid h-64 grid-cols-2", look === "apart" ? "gap-2" : "overflow-hidden rounded-card")}>
        <div className={half}>
          <Room time="day" className="object-[35%_50%]" />
          <WhereSmall name="Dana" time="09:42" online className="absolute top-3 left-3" />
          <Person who="dana" className="absolute bottom-3 left-3 h-36 w-auto" />
        </div>
        <div className={half}>
          <Room time="night" className="object-[25%_50%]" />
          <WhereSmall name="You" time="00:42" className="absolute top-3 right-3" />
          <Asleep className="absolute bottom-19 left-9 scale-75" />
          <Person who="you" className="absolute inset-x-2 bottom-3 h-auto" />
        </div>
      </div>
      <Conversation className="border p-4" />
    </div>
  )
}

export function NightScene({ className }: { className?: string }) {
  // The look to compare, from the address (?bobbin=apart); the cut is the default.
  const look = useSyncExternalStore<Look>(
    () => () => {},
    () => (new URLSearchParams(location.search).get("bobbin") === "apart" ? "apart" : "cut"),
    () => "cut",
  )
  return (
    <div
      role="img"
      aria-label="It's 09:42 in Berlin and Dana is at her desk. She asks how many projects the free plan keeps. It's 00:42 in San Francisco and you're asleep, so your Bobbin answers for you from a decision already made, and she carries on."
      className={className}
    >
      <Wide key={`w-${look}`} look={look} />
      <Narrow key={`n-${look}`} look={look} />
    </div>
  )
}
