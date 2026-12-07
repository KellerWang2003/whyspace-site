"use client"
// What else Bobbin does for you, after the scroll has introduced it (bobbin-intro.tsx) and shown it answering a
// teammate while you're offline (bobbin-night.tsx). The list on the left plays by itself, one thing after the
// next, and a click picks one. On the right is the real app (screenshots of its own screens, with a generic team),
// uncovered a step at a time the way it happens: a question, then Bobbin's answer.
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { cn } from "cn"
import { CardWash } from "@/components/brand/paint"
import { BobbinFace } from "@/components/story/bobbin-face"
import { PAGE } from "@/components/story/layout"

// `steps` are how far down the picture shows at each beat, in the picture's own pixels (its last is all of it).
// `phone` is the same screen taken in a narrow window (public/app-shots/bobbin-<id>-phone.webp, PHONE wide), with
// as many steps: a phone shows that one instead of the wide window shrunk down too small to read.
type Feature = { id: string; title: string; line: string; w: number; h: number; steps: number[]; phone: number[]; alt: string }
const PHONE = { w: 440, h: 508 }

const FEATURES: Feature[] = [
  {
    id: "ask",
    title: "Ask it about any project",
    line: "It answers from the decisions and docs you can see.",
    w: 648,
    h: 540,
    steps: [111, 232, 283, 540],
    phone: [108, 227, 280, 508],
    alt: "Whyspace: asking your Bobbin why sign-up only asks for an email. It answers from the decision, and shows it.",
  },
  {
    id: "logs",
    title: "It logs decisions as you chat",
    line: "Say it once, and it's saved for the team.",
    w: 672,
    h: 560,
    steps: [110, 211, 396, 560],
    phone: [115, 220, 399, 508],
    alt: "Whyspace: you say where pricing goes in a team chat, and your Bobbin logs it as a decision under your message.",
  },
  {
    id: "catchup",
    title: "It catches you up",
    line: "What changed in a project since you last looked.",
    w: 636,
    h: 530,
    steps: [61, 281, 530],
    phone: [46, 293, 508],
    alt: "Whyspace: a project's Home, where your Bobbin sums up what changed since you were last there.",
  },
]

// The pace: a beat before the first step, a beat between steps, then a rest on the finished picture.
const FIRST_MS = 900
const STEP_MS = 1400
const REST_MS = 3000
const lengthOf = (f: Feature) => FIRST_MS + (f.steps.length - 1) * STEP_MS + REST_MS
const stepAt = (f: Feature, t: number) => (t < FIRST_MS ? 0 : Math.min(f.steps.length - 1, 1 + Math.floor((t - FIRST_MS) / STEP_MS)))

// A picture of the app with a cover over what hasn't happened yet: the app's own paper, with a soft top edge. The
// cover is a new one each time the picture starts playing (the key), so it starts from the top instead of sliding
// back up.
function Uncover({ src, w, h, shown, playing, alt, className }: { src: string; w: number; h: number; shown: number; playing: boolean; alt: string; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden", className)} style={{ aspectRatio: `${w} / ${h}` }}>
      <Image src={src} alt={alt} width={w} height={h} unoptimized className="size-full" />
      <span
        key={playing ? "playing" : "resting"}
        aria-hidden
        className={cn(
          "absolute inset-0 bg-paper ease-settle before:absolute before:inset-x-0 before:bottom-full before:h-5 before:bg-linear-to-b before:from-paper/0 before:to-paper motion-reduce:transition-none",
          playing ? "transition-transform duration-700" : "transition-none",
        )}
        style={{ transform: `translateY(${((shown / h) * 100).toFixed(2)}%)` }}
      />
    </div>
  )
}

export function BobbinStory() {
  const [active, setActive] = useState(0)
  const [step, setStep] = useState(0)
  const [still, setStill] = useState(false)
  const root = useRef<HTMLElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  // The clock runs only while the section is on screen and the pointer isn't resting on the picture.
  const clock = useRef({ t: 0, active: 0, step: 0, held: false, onScreen: false })

  useEffect(() => {
    const el = root.current
    if (!el) return
    const c = clock.current
    const reduce = matchMedia("(prefers-reduced-motion: reduce)")
    // With Reduce motion on, nothing plays: each picture shows whole, and the list still picks.
    if (reduce.matches) {
      const id = requestAnimationFrame(() => setStill(true))
      return () => cancelAnimationFrame(id)
    }
    const seen = new IntersectionObserver(([e]) => (c.onScreen = e.isIntersecting), { threshold: 0.35 })
    seen.observe(el)
    let last = performance.now()
    let raf = requestAnimationFrame(function tick(now) {
      const dt = Math.min(now - last, 100)
      last = now
      if (c.onScreen && !c.held) c.t += dt
      const f = FEATURES[c.active]
      if (c.t >= lengthOf(f)) {
        c.active = (c.active + 1) % FEATURES.length
        c.t = 0
        c.step = 0
        setActive(c.active)
        setStep(0)
      } else {
        const s = stepAt(f, c.t)
        if (s !== c.step) {
          c.step = s
          setStep(s)
        }
      }
      if (bar.current) bar.current.style.scale = `${Math.min(c.t / lengthOf(FEATURES[c.active]), 1).toFixed(4)} 1`
      raf = requestAnimationFrame(tick)
    })
    return () => {
      seen.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  const pick = (i: number) => {
    const c = clock.current
    c.active = i
    c.t = 0
    c.step = 0
    setActive(i)
    setStep(0)
  }

  return (
    <section ref={root} className={cn(PAGE, "grid items-center gap-x-20 gap-y-12 pt-16 pb-section lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]")}>
      <div>
        <BobbinFace playful className="size-16" />
        <h2 className="mt-5 type-display-xl text-balance">What else your Bobbin does.</h2>
        <div role="tablist" aria-label="What Bobbin does" aria-orientation="vertical" className="mt-8 flex flex-col">
          {FEATURES.map((f, i) => {
            const on = i === active
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                id={`bobbin-tab-${f.id}`}
                aria-selected={on}
                aria-controls={`bobbin-panel-${f.id}`}
                onClick={() => pick(i)}
                className="group relative cursor-pointer py-4 text-left outline-none focus-ring"
              >
                <span className={cn("block type-heading transition-colors duration-300", on ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>{f.title}</span>
                <span className={cn("grid transition-[grid-template-rows] duration-500 ease-settle motion-reduce:transition-none", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <span className="overflow-hidden">
                    <span className="block pt-1 type-body text-muted-foreground">{f.line}</span>
                  </span>
                </span>
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-border">
                  {on && <span ref={bar} className={cn("block h-full origin-left bg-primary", still ? "scale-x-100" : "scale-x-0")} />}
                </span>
              </button>
            )
          })}
        </div>
      </div>
      <div
        className="relative isolate overflow-hidden rounded-card p-4 sm:p-8"
        onPointerEnter={() => (clock.current.held = true)}
        onPointerLeave={() => (clock.current.held = false)}
      >
        <CardWash color="lavender" seed={9} />
        <div
          className="relative aspect-6/5 overflow-hidden rounded-window border border-border bg-paper max-md:aspect-(--phone)"
          style={{ "--phone": `${PHONE.w} / ${PHONE.h}` } as React.CSSProperties}
        >
          {FEATURES.map((f, i) => {
            const on = i === active
            // A picture that isn't playing shows whole, so it fades out as it was.
            const at = on && !still ? step : f.steps.length - 1
            return (
              <div
                key={f.id}
                role="tabpanel"
                id={`bobbin-panel-${f.id}`}
                aria-labelledby={`bobbin-tab-${f.id}`}
                aria-hidden={!on}
                className={cn("absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none", on ? "opacity-100" : "opacity-0")}
              >
                <Uncover src={`/app-shots/bobbin-${f.id}.webp`} w={f.w} h={f.h} shown={f.steps[at]} playing={on} alt={f.alt} className="max-md:hidden" />
                <Uncover src={`/app-shots/bobbin-${f.id}-phone.webp`} w={PHONE.w} h={PHONE.h} shown={f.phone[at]} playing={on} alt={f.alt} className="md:hidden" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
