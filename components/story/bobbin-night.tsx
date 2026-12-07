"use client"
// What Bobbin is for (Keller, Dec 6): your team keeps running while you're offline. One night, played by the
// scroll like the stories above it: it's midnight where you are, a teammate in another time zone asks you
// something, your Bobbin answers from a decision you made, she carries on, and the sun comes up over the valley
// the page opened on. The chat is the real app (a screenshot of its own screen, with the generic team), uncovered
// as it happens. A narrow screen, or Reduce motion, gets the night as one still picture instead.
import Image from "next/image"
import { useEffect, useRef } from "react"
import { Moon, Sun } from "lucide-react"
import { cn } from "cn"
import { BobbinFace, HOP, MINE } from "@/components/story/bobbin-face"
import { Fit, type Near } from "@/components/story/fit"
import { PAGE } from "@/components/story/layout"
import { Watercolor } from "@/components/story/watercolor"

// The chat's picture (public/app-shots/bobbin-night.webp) in the app's own pixels, and how far down it shows at
// each beat: nothing, her question, your Bobbin's answer, the decision it's from, why it answered, her thanks.
const SHOT = { w: 672, h: 488, steps: [0, 75, 127, 284, 403, 488] }
// A phone shows the chat near enough to read: the question, the answer and the decision fill the width, and the far
// side of the decision's card runs off the edge.
const NEAR: Near = { x: 8, w: 472 }
const ALT = "Whyspace: at 23:42 a teammate asks how many projects the free plan keeps. Your Bobbin answers from your decision, because you were away, and she carries on."
// When each beat happens, as progress through the scroll, and when the sun comes up.
const BEATS = [0.03, 0.25, 0.49, 0.58, 0.7]
const SUNRISE = [0.7, 0.82]
// What's said over the sky, the part of the scroll each line belongs to, and whether the sky is dark behind it.
const LINES: [number, number, string, boolean][] = [
  [-1, 0.2, "It’s midnight. A teammate needs an answer.", true],
  [0.24, 0.44, "You’re offline. Your Bobbin answers for you.", true],
  [0.48, 0.68, "It answers from a decision you already made.", true],
  [0.8, 2, "Nobody waits for you to wake up.", false],
]
const STILL = "You’re offline. Your Bobbin answers for you, from a decision you already made."

// The scene is laid out in a box this size and scales to fit the card.
const BOX = { w: 1264, h: 600 }
// The chat grows down from here as things happen in it.
const PANEL = { w: 680, top: 88 }
// The night on both clocks: it starts at 23:42 for you (08:42 for her, nine hours ahead), she writes back three
// minutes later, and the sun is up at 07:30.
const START = 23 * 60 + 42
const AHEAD = 9 * 60
const THANKS = 3
const UNTIL_MORNING = 7 * 60 + 30 + 24 * 60 - START - THANKS
// How tall the chat is at a beat, in the box's pixels.
const tall = (step: number) => (SHOT.steps[step] * PANEL.w) / SHOT.w
const clock = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const CAPTION = { "--text-display-xl": "2.75rem" } as React.CSSProperties

// One person's place in the night: who, whether they're online, and the time where they are.
function Place({ initial, name, city, time, mine, className, children }: { initial: string; name: string; city: string; time: string; mine?: boolean; className?: string; children?: React.ReactNode }) {
  const swap = "transition-opacity duration-700"
  return (
    <div className={cn("absolute w-58 rounded-window border bg-paper p-4 text-left", className)}>
      {children}
      <div className="flex items-center gap-3">
        <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-muted type-label text-muted-foreground">
          {initial}
        </span>
        <div>
          <p className="type-subhead">{name}</p>
          {mine ? (
            // Offline through the night, back online once the sun is up.
            <p className="relative type-label text-muted-foreground">
              <span className={cn("flex items-center gap-1.5 group-data-day/night:opacity-0", swap)}>
                <span aria-hidden className="size-1.5 rounded-full bg-muted-foreground/50" />
                Offline
              </span>
              <span aria-hidden className={cn("absolute inset-0 flex items-center gap-1.5 opacity-0 group-data-day/night:opacity-100", swap)}>
                <span className="size-1.5 rounded-full bg-leaf" />
                Online
              </span>
            </p>
          ) : (
            <p className="flex items-center gap-1.5 type-label text-muted-foreground">
              <span aria-hidden className="size-1.5 rounded-full bg-leaf" />
              Online
            </p>
          )}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 border-t pt-3 type-body text-muted-foreground">
        <span aria-hidden className="relative size-4">
          {mine ? (
            <>
              <Moon strokeWidth={1.5} className={cn("absolute inset-0 size-4 group-data-day/night:opacity-0", swap)} />
              <Sun strokeWidth={1.5} className={cn("absolute inset-0 size-4 opacity-0 group-data-day/night:opacity-100", swap)} />
            </>
          ) : (
            <Sun strokeWidth={1.5} className="size-4" />
          )}
        </span>
        {city}
        <span data-clock={mine ? "mine" : "hers"} className="ml-auto type-subhead text-foreground tabular-nums">
          {time}
        </span>
      </div>
    </div>
  )
}

const shot = (className: string, priority?: boolean) => (
  <Image src="/app-shots/bobbin-night.webp" alt={ALT} width={SHOT.w} height={SHOT.h} unoptimized priority={priority} className={className} />
)

// The finished chat on its own, for the still pictures.
function StillChat({ priority }: { priority?: boolean }) {
  return (
    <div className="mx-auto mt-8 max-w-2xl">
      <Fit width={SHOT.w} height={SHOT.h} near={NEAR}>
        {shot("size-full md:rounded-window", priority)}
      </Fit>
    </div>
  )
}

export function BobbinNight() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sec = section.current,
      st = stage.current
    if (!sec || !st) return
    const card = st.querySelector<HTMLElement>("[data-card]")!
    const box = st.querySelector<HTMLElement>("[data-box]")!
    const dawn = st.querySelector<HTMLElement>("[data-dawn]")!
    const group = st.querySelector<HTMLElement>("[data-group]")!
    const panel = st.querySelector<HTMLElement>("[data-panel]")!
    const face = st.querySelector<HTMLElement>("[data-face]")!
    const mine = st.querySelector<HTMLElement>("[data-clock=mine]")!
    const hers = st.querySelector<HTMLElement>("[data-clock=hers]")!
    const lines = [...st.querySelectorAll<HTMLElement>("[data-line]")]
    let frame = 0
    let shown = -1
    let minutes = -1

    const draw = () => {
      frame = 0
      const w = card.clientWidth,
        h = card.clientHeight
      // Hidden (a narrow screen, or Reduce motion): the still picture shows instead.
      if (!w) return
      const p = Math.min(-sec.getBoundingClientRect().top / Math.max(sec.offsetHeight - st.clientHeight, 1), 1)
      box.style.transform = `translate(-50%, -50%) scale(${Math.min(1.25, (w - 48) / BOX.w, (h - 40) / BOX.h).toFixed(4)})`

      // The chat: each beat uncovers the next thing that happened in it.
      const step = BEATS.filter((b) => p >= b).length
      if (step !== shown) {
        // Your Bobbin hops as it answers, and stays pleased with itself.
        if (step >= 2 && shown < 2 && shown >= 0) face.animate(HOP, { duration: 640, easing: "cubic-bezier(.3, .7, .4, 1)" })
        face.toggleAttribute("data-joy", step >= 2)
        shown = step
        panel.style.opacity = step ? "1" : "0"
        panel.style.height = `${tall(step).toFixed(1)}px`
        // The chat and the two people sit lower in the night while the chat is short, and rise as it grows.
        group.style.transform = `translateY(${((tall(SHOT.steps.length - 1) - tall(Math.max(step, 1))) * 0.35).toFixed(1)}px)`
      }

      // The sun comes up, and both clocks run on to the morning.
      const day = ease(clamp((p - SUNRISE[0]) / (SUNRISE[1] - SUNRISE[0])))
      dawn.style.opacity = day.toFixed(3)
      card.toggleAttribute("data-day", day > 0.5)
      const m = (step >= 5 ? THANKS : 0) + Math.round(day * UNTIL_MORNING)
      if (m !== minutes) {
        minutes = m
        mine.textContent = clock(START + m)
        hers.textContent = clock(START + AHEAD + m)
      }

      lines.forEach((el, i) => {
        const [from, to] = LINES[i]
        const t = Math.min(clamp((p - from) / 0.035), clamp((to - p) / 0.035))
        el.style.opacity = String(t)
        el.style.transform = `translateY(${((1 - t) * (p < from + 0.05 ? 12 : -12)).toFixed(1)}px)`
      })
    }
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    ask()
    addEventListener("scroll", ask, { passive: true })
    addEventListener("resize", ask)
    return () => {
      removeEventListener("scroll", ask)
      removeEventListener("resize", ask)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <section ref={section} aria-label="Your Bobbin answers while you’re offline" className="relative h-[380svh] max-md:hidden motion-reduce:hidden">
        <div ref={stage} className="sticky top-0 h-svh">
          {/* The card fills the window under the nav. */}
          <div className={cn(PAGE, "@container flex h-full items-center pt-20 pb-5")}>
            {/* No taller than a wide picture, so a tall window doesn't leave the scene lost in the sky. */}
            <div data-card className="group/night relative isolate h-full max-h-[58cqw] w-full overflow-hidden rounded-card">
              <Watercolor night className="-z-20" />
              <div data-dawn className="absolute inset-0 -z-10 opacity-0">
                <Watercolor />
              </div>
              <div data-box className="absolute top-1/2 left-1/2 will-change-transform" style={{ width: BOX.w, height: BOX.h }}>
                {LINES.map(([, , text, dark]) => (
                  <p key={text} data-line className={cn("absolute inset-x-0 top-0 text-center type-display-xl opacity-0", dark && "text-paper")} style={CAPTION}>
                    {text}
                  </p>
                ))}
                <div data-group className="absolute inset-0 transition-transform duration-700 ease-settle">
                  <Place initial="D" name="Dana" city="Berlin" time={clock(START + AHEAD)} className="top-28 left-7.5" />
                  {/* The chat is as tall as what has happened in it so far. */}
                  <div
                    data-panel
                    className="absolute left-1/2 h-0 -translate-x-1/2 overflow-hidden rounded-window bg-paper opacity-0 transition-[height,opacity] duration-700 ease-settle"
                    style={{ top: PANEL.top, width: PANEL.w }}
                  >
                    {shot("h-auto w-full")}
                    <span aria-hidden className="pointer-events-none absolute inset-0 rounded-window border" />
                  </div>
                  <Place initial="M" name="You" city="San Francisco" time={clock(START)} mine className="top-60 right-7.5">
                    {/* Your Bobbin sits on your card: it's up while you aren't. */}
                    <BobbinFace face={MINE} label="Your Bobbin" className="absolute bottom-full left-1/2 z-10 size-28 -translate-x-1/2 translate-y-3.5" />
                  </Place>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-page pt-12 md:motion-safe:hidden">
        <div className="relative isolate overflow-hidden rounded-card px-4 pt-10 pb-4 text-center sm:px-10 sm:pb-10">
          <Watercolor night className="-z-10" />
          <BobbinFace face={MINE} className="size-16" />
          <p className="mx-auto mt-4 max-w-xl type-title text-balance text-paper">{STILL}</p>
          <StillChat />
        </div>
      </section>
    </>
  )
}

// The night as one still picture, for the pages that open on it: the two people, the finished chat, and your
// Bobbin up on your card. It's laid out like the scroll's last night-time frame, without the room for its lines.
const SCENE_H = Math.ceil(tall(SHOT.steps.length - 1))

export function NightScene({ className }: { className?: string }) {
  return (
    <div className={cn("relative isolate overflow-hidden rounded-card", className)}>
      <Watercolor night className="-z-10" />
      <div className="px-12 py-16 max-md:hidden">
        <Fit width={BOX.w} height={SCENE_H}>
          <Place initial="D" name="Dana" city="Berlin" time={clock(START + AHEAD + THANKS)} className="top-6 left-7.5" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 overflow-hidden rounded-window bg-paper" style={{ width: PANEL.w }}>
            {shot("h-auto w-full", true)}
            <span aria-hidden className="pointer-events-none absolute inset-0 rounded-window border" />
          </div>
          <Place initial="M" name="You" city="San Francisco" time={clock(START + THANKS)} mine className="top-38 right-7.5">
            <BobbinFace face={MINE} joy label="Your Bobbin" className="absolute bottom-full left-1/2 z-10 size-28 -translate-x-1/2 translate-y-3.5" />
          </Place>
        </Fit>
      </div>
      <div className="px-4 pt-10 pb-4 text-center sm:px-10 sm:pb-10 md:hidden">
        <BobbinFace face={MINE} joy className="size-16" />
        <StillChat priority />
      </div>
    </div>
  )
}
