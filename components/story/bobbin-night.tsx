"use client"
// What Bobbin is for (Keller, Dec 7): your teammate is online while you're offline, and your Bobbin answers her
// for you. Dana sits far left in her morning, you far right at your midnight, and the chat is in the middle: her
// messages come from her side, your Bobbin's from yours. It plays once as it scrolls into view (typing, then each
// message) and again when it comes back. Every message lands in a place kept for it, so nothing moves or grows
// while you read. A phone stacks it: Dana, the chat, then you. Reduce motion shows it all at once.
import Image from "next/image"
import { useEffect, useRef } from "react"
import { Moon, Sun } from "lucide-react"
import { cn } from "cn"
import { BobbinFace, MINE } from "@/components/story/bobbin-face"
import { Fit } from "@/components/story/fit"

type Who = "dana" | "you"

// A lake with a cabin, in the morning and under the moon (Keller, Dec 9): baked from scenes.ts into
// public/paintings/lake-*.webp (scripts/bake-paintings.mjs) so both scenes show without live SVG filter work.
function Lake({ name, className }: { name: "lake-day" | "lake-night" | "lake-day-phone" | "lake-night-phone"; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/paintings/${name}.webp`}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
      className={cn("pointer-events-none absolute inset-0 size-full object-cover", className)}
    />
  )
}
const Grain = () => <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-size-[256px] bg-[url(/paintings/grain.webp)] opacity-50 mix-blend-multiply" />

function Photo({ who, className }: { who: Who; className?: string }) {
  return <Image src={`/people/${who}.webp`} alt="" width={96} height={96} unoptimized className={cn("size-8 shrink-0 rounded-full object-cover", className)} />
}

/** One person's place: who, whether they're online, and the time where they are. */
function Place({ who, name, city, time, online, className }: { who: Who; name: string; city: string; time: string; online?: boolean; className?: string }) {
  const Icon = online ? Sun : Moon
  return (
    <div data-place={who} className={cn("w-52 rounded-window border bg-paper p-3.5 text-left outline-2 outline-offset-2 outline-transparent", className)}>
      <div className="flex items-center gap-2.5">
        <Photo who={who} className="size-10" />
        <div>
          <p className="type-body font-medium">{name}</p>
          <p className="flex items-center gap-1.5 type-label text-muted-foreground">
            <span aria-hidden className={cn("size-1.5 rounded-full", online ? "bg-leaf" : "bg-muted-foreground/50")} />
            {online ? "Online" : "Offline"}
          </p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 border-t pt-3 type-label text-muted-foreground">
        <Icon aria-hidden strokeWidth={1.5} className="size-3.5" />
        {city}
        <span className="ml-auto type-body font-medium text-foreground tabular-nums">{time}</span>
      </div>
    </div>
  )
}

const Dots = () => (
  <span className="flex gap-1 py-1">
    {[0, 1, 2].map((i) => (
      <span key={i} className="size-1.5 rounded-full bg-muted-foreground/60 group-data-typing/night:animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
    ))}
  </span>
)

// The typing dots and the message share one grid cell, so the message lands where the dots were.
function FromDana({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="flex items-end gap-2.5">
      <span data-avatar={n} className="shrink-0 opacity-0">
        <Photo who="dana" />
      </span>
      <div className="grid min-w-0 grid-cols-1">
        <span data-typing={n} className="col-start-1 row-start-1 w-fit self-end rounded-2xl rounded-bl-md bg-muted px-3.5 py-2 opacity-0">
          <Dots />
        </span>
        <p data-msg={n} className="col-start-1 row-start-1 w-fit rounded-2xl rounded-bl-md bg-muted px-3.5 py-2 type-body opacity-0">
          {children}
        </p>
      </div>
    </div>
  )
}

/** Your Bobbin's answer, from your side: the answer, the decision it's from, and when it answered. It never says
    "you" inside Dana's chat, where it would read as her (Keller, Dec 7). Its picture is Bobbin alone. */
function FromBobbin({ n }: { n: number }) {
  return (
    <div className="flex items-start justify-end gap-2.5">
      <div className="grid min-w-0 grid-cols-1 justify-items-end">
        <span data-typing={n} className="col-start-1 row-start-1 w-fit self-end rounded-2xl rounded-br-md bg-lavender-wash px-3.5 py-2 opacity-0">
          <Dots />
        </span>
        <div data-msg={n} className="col-start-1 row-start-1 flex w-full flex-col items-end opacity-0">
          <p className="mb-1 type-label text-muted-foreground">Your Bobbin, for you</p>
          <p className="w-fit rounded-2xl rounded-br-md bg-lavender-wash px-3.5 py-2 type-body">Three. That was decided yesterday.</p>
          <div data-part className="mt-2 w-64 max-w-full rounded-lg border bg-paper px-3.5 py-3 text-left">
            <p className="flex items-center gap-1.5 type-label text-primary">
              <span aria-hidden className="size-1.5 rounded-full bg-primary" />
              Decided
            </p>
            <p className="mt-1 type-body font-medium">The free plan keeps three projects</p>
          </div>
          <p data-part className="mt-2 flex items-center gap-1.5 type-label text-muted-foreground">
            <Moon aria-hidden strokeWidth={1.5} className="size-3.5" />
            Answered at 00:42 in San Francisco
          </p>
        </div>
      </div>
      {/* Beside the answer's bubble, below the label over it. */}
      <span data-avatar={n} className="mt-6 shrink-0 opacity-0">
        <BobbinFace face={MINE} joy className="size-8 shrink-0" />
      </span>
    </div>
  )
}

function Chat({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-6 rounded-window border bg-paper p-6 text-left", className)}>
      <FromDana n={1}>How many projects does the free plan keep?</FromDana>
      <FromBobbin n={2} />
      <FromDana n={3}>Thanks. That unblocks the paywall.</FromDana>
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
      all("[data-msg], [data-part], [data-avatar]").forEach((e) => (e.style.opacity = "1"))
      return
    }
    let timers: number[] = []
    const at = (ms: number, f: () => void) => timers.push(window.setTimeout(f, ms))
    const show = (e: HTMLElement, from = "translateY(6px)") =>
      e.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: "none" }], { duration: 420, easing: EASE, fill: "forwards" })
    const hide = (e: HTMLElement) => e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: "forwards" })
    const you = q("[data-place=you]")

    // One message: its picture and typing dots, then the message from its sender's side.
    const say = (n: number, side: "left" | "right", start: number, typing = 900) => {
      at(start, () => {
        show(q(`[data-avatar="${n}"]`), "scale(.6)")
        show(q(`[data-typing="${n}"]`))
      })
      at(start + typing, () => {
        hide(q(`[data-typing="${n}"]`))
        show(q(`[data-msg="${n}"]`), `translateX(${side === "left" ? -10 : 10}px)`)
      })
    }
    const play = () => {
      el.dataset.typing = ""
      const parts = all("[data-msg='2'] [data-part]")
      parts.forEach((e) => (e.style.opacity = "0"))
      say(1, "left", 200)
      // Your card lights up: the answer comes from your side.
      at(2100, () => you.animate([{ outlineColor: "transparent" }, { outlineColor: "var(--color-lavender)" }, { outlineColor: "transparent" }], { duration: 1600, easing: "ease-in-out" }))
      say(2, "right", 2500, 1000)
      parts.forEach((e, i) => at(4100 + i * 450, () => show(e)))
      say(3, "left", 5300, 800)
      at(6300, () => delete el.dataset.typing)
    }
    const reset = () => {
      delete el.dataset.typing
      timers.forEach(clearTimeout)
      timers = []
      all("[data-msg], [data-typing], [data-part], [data-avatar], [data-place]").forEach((e) => {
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
const BOX = { w: 1360, h: 660 }

function Wide() {
  const root = usePlay()
  return (
    <div ref={root} className="group/night relative isolate overflow-hidden rounded-card max-md:hidden">
      <Lake name="lake-night" className="-z-10" />
      <Lake name="lake-day" className="-z-10 mask-r-from-40% mask-r-to-60%" />
      <Grain />
      <Fit width={BOX.w} height={BOX.h}>
        <Place who="dana" name="Dana" city="Berlin" time="09:42" online className="absolute top-1/2 left-12 -translate-y-1/2" />
        <Chat className="absolute top-1/2 left-1/2 w-120 -translate-x-1/2 -translate-y-1/2" />
        <Place who="you" name="You" city="San Francisco" time="00:42" className="absolute top-1/2 right-12 -translate-y-1/2" />
      </Fit>
    </div>
  )
}

function Narrow() {
  const root = usePlay()
  return (
    <div ref={root} className="group/night relative isolate flex flex-col gap-4 overflow-hidden rounded-card p-4 md:hidden">
      <Lake name="lake-night-phone" className="-z-10" />
      <Lake name="lake-day-phone" className="-z-10 mask-b-from-35% mask-b-to-60%" />
      <Grain />
      <Place who="dana" name="Dana" city="Berlin" time="09:42" online />
      <Chat className="gap-5 p-4" />
      <Place who="you" name="You" city="San Francisco" time="00:42" className="self-end" />
    </div>
  )
}

export function NightScene({ className }: { className?: string }) {
  return (
    <div role="img" aria-label="Dana, online at 09:42 in Berlin, asks how many projects the free plan keeps. You're offline at 00:42 in San Francisco, so your Bobbin answers for you from a decision already made, and she carries on." className={className}>
      <Wide />
      <Narrow />
    </div>
  )
}
