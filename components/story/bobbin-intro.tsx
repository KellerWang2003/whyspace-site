"use client"
// Who Bobbin is, played by the scroll like the story above it, before the night that shows what it's for
// (bobbin-night.tsx). The stage stays put while you scroll through it: your Bobbin comes in, your teammates'
// Bobbins step out beside it (everyone gets one), then your decisions gather around yours (it learns from them).
// A narrow screen, or Reduce motion, gets the same thing as one still picture instead.
import { useEffect, useRef } from "react"
import { cn } from "cn"
import { CardWash, Wash } from "@/components/brand/paint"
import { BobbinFace, HOP, MINE, type Face } from "@/components/story/bobbin-face"
import { DECISIONS } from "@/components/story/data"
import { WASH_SOFT_BOTTOM } from "@/components/story/layout"

// Your teammates' Bobbins, each with a face of its own, and which side of yours each stands on (-2 is far left).
const TEAM: { face: Face; whose: string; label: string; at: number }[] = [
  { face: { pigment: "apricot", shape: "note", eyes: "dots", mouth: "smile", seed: 5 }, whose: "Designer’s", label: "The designer’s Bobbin", at: -2 },
  { face: { pigment: "sky", shape: "arch", eyes: "happy", mouth: "flat", seed: 9 }, whose: "Engineer’s", label: "The engineer’s Bobbin", at: -1 },
  { face: { pigment: "rose", shape: "drop", eyes: "wide", mouth: "smile", seed: 14 }, whose: "PM’s", label: "The product manager’s Bobbin", at: 1 },
  { face: { pigment: "leaf", shape: "star", eyes: "dots", mouth: "smile", seed: 21 }, whose: "Marketer’s", label: "The marketer’s Bobbin", at: 2 },
]

const TITLE = "Meet Bobbin, your own AI teammate."
// What's said under the faces, and the part of the scroll each line belongs to.
const LINES: [number, number, string][] = [
  [-0.12, 0.3, TITLE],
  [0.34, 0.62, "Everyone on your team gets one."],
  [0.66, 2, "Yours learns from every decision you make."],
]

// Where each decision settles around your Bobbin: an arc over its head from one side to the other, in pixels
// from the middle of its face, with a tilt. `RANK` is the order they arrive in, from both sides at once.
const HALO: [number, number, number][] = [
  [-490, 70, -4],
  [-520, -45, 3],
  [-420, -160, -3],
  [-170, -235, 4],
  [170, -235, -3],
  [420, -160, 2],
  [520, -45, -4],
  [490, 70, 3],
]
const RANK = [0, 2, 4, 6, 7, 5, 3, 1]
// How far to each side a teammate's Bobbin stands.
const BESIDE = [0, 212, 384]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const out = (t: number) => 1 - Math.pow(1 - t, 3)

function Mate({ face, whose, label, faceClass, labelClass = "mt-3" }: { face: Face; whose: string; label: string; faceClass: string; labelClass?: string }) {
  return (
    <div className="relative">
      <BobbinFace face={face} label={label} className={faceClass} />
      <span className={cn("absolute top-full left-1/2 -translate-x-1/2 type-subhead font-normal whitespace-nowrap text-muted-foreground max-sm:hidden", labelClass)}>{whose}</span>
    </div>
  )
}

export function BobbinIntro() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sec = section.current,
      st = stage.current
    if (!sec || !st) return
    const me = st.querySelector<HTMLElement>("[data-me]")!
    const face = me.querySelector<HTMLElement>("[data-face]")!
    const mine = st.querySelector<HTMLElement>("[data-mine]")!
    const mates = [...st.querySelectorAll<HTMLElement>("[data-mate]")]
    const slips = [...st.querySelectorAll<HTMLElement>("[data-slip]")]
    const lines = [...st.querySelectorAll<HTMLElement>("[data-line]")]
    let frame = 0
    let happy = false

    const draw = () => {
      frame = 0
      const w = st.clientWidth,
        h = st.clientHeight
      // Hidden (a narrow screen, or Reduce motion): the still picture shows instead.
      if (!w) return
      const p = Math.min(-sec.getBoundingClientRect().top / Math.max(sec.offsetHeight - h, 1), 1)
      // Everything is laid out for a 1360 x 760 stage and shrinks together on a smaller one.
      const k = Math.min(1, w / 1360, h / 760)
      const cy = h * 0.47
      const at = (x: number, y: number) => `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${(cy + y).toFixed(1)}px)`

      // Yours comes in while the stage is still scrolling into place.
      const a = out(clamp((p + 0.26) / 0.24))
      me.style.opacity = String(clamp(a * 1.5))
      me.style.transform = `${at(0, (1 - a) * 60 * k)} rotate(${((1 - a) * -24).toFixed(2)}deg) scale(${(k * (0.55 + 0.45 * a)).toFixed(4)})`

      // Your teammates' step out from behind it, the nearer ones first, and step back before the decisions come.
      const leave = ease(clamp((p - 0.6) / 0.07))
      mates.forEach((el, i) => {
        const side = TEAM[i].at
        const t = out(clamp((p - 0.3 - (Math.abs(side) - 1) * 0.03) / 0.1))
        el.style.opacity = String(t * (1 - leave))
        el.style.transform = `${at(Math.sign(side) * BESIDE[Math.abs(side)] * k * (t + leave * 0.2), 0)} scale(${(k * (0.4 + 0.6 * t) * (1 - 0.25 * leave)).toFixed(4)})`
      })
      mine.style.opacity = String(out(clamp((p - 0.3) / 0.1)))

      // Then the decisions come in from every side and settle around it.
      slips.forEach((el, i) => {
        const [x, y, tilt] = HALO[i]
        const c = out(clamp((p - 0.66 - RANK[i] * 0.02) / 0.16))
        const far = 1 + (1 - c) * 1.7
        el.style.opacity = String(clamp(c * 2))
        el.style.transform = `${at(x * k * far, y * k * far)} rotate(${(tilt + (1 - c) * (x < 0 ? -28 : 28)).toFixed(2)}deg) scale(${(k * (1 + (1 - c) * 0.3)).toFixed(4)})`
      })
      // With all of them there, it grins.
      if (p > 0.95 !== happy) {
        happy = !happy
        face.toggleAttribute("data-joy", happy)
        if (happy) face.animate(HOP, { duration: 640, easing: "cubic-bezier(.3, .7, .4, 1)" })
      }

      lines.forEach((el, i) => {
        const [from, to] = LINES[i]
        const t = Math.min(clamp((p - from) / 0.035), clamp((to - p) / 0.035))
        el.style.opacity = String(t)
        el.style.transform = `translateY(${((1 - t) * (p < from + 0.05 ? 14 : -14)).toFixed(1)}px)`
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
      <section ref={section} aria-label="Meet Bobbin" className="relative h-[320svh] max-md:hidden motion-reduce:hidden">
        <div ref={stage} className="sticky top-0 isolate h-svh overflow-hidden">
          <Wash color="lavender" corner="bottom-right" seed={17} className={WASH_SOFT_BOTTOM} />
          <div className="absolute inset-x-0 top-[67svh] z-10 px-page">
            {LINES.map(([, , text], i) => {
              const Line = i === 0 ? "h2" : "p"
              return (
                <Line key={text} data-line className="absolute inset-x-0 mx-auto max-w-6xl px-6 text-center type-display-xl text-balance opacity-0">
                  {text}
                </Line>
              )
            })}
          </div>
          {TEAM.map((t) => (
            <div key={t.whose} data-mate className="absolute top-0 left-1/2 opacity-0 will-change-transform">
              {/* Their labels sit on one line with "Yours", under the bigger face. */}
              <Mate face={t.face} whose={t.whose} label={t.label} faceClass="size-34" labelClass="mt-12" />
            </div>
          ))}
          {DECISIONS.map((d, i) => (
            <div key={d.title} data-slip className="absolute top-0 left-1/2 z-2 opacity-0 will-change-transform">
              <div className="relative isolate flex h-27 w-60 flex-col overflow-hidden rounded-window border bg-paper p-4 text-left">
                <CardWash color={d.color} seed={i + 2} />
                <span className="type-label text-primary">● Decided</span>
                <p className="mt-1.5 type-subhead text-balance">{d.title}</p>
              </div>
            </div>
          ))}
          <div data-me className="absolute top-0 left-1/2 z-3 opacity-0 will-change-transform">
            <BobbinFace face={MINE} label="Your Bobbin" className="size-52 origin-[50%_90.625%]" />
            <span data-mine className="absolute top-full left-1/2 mt-3 -translate-x-1/2 type-subhead opacity-0">
              Yours
            </span>
          </div>
        </div>
      </section>

      <section className="px-page pt-16 text-center md:motion-safe:hidden">
        <div className="flex items-end justify-center gap-2 sm:gap-5 sm:pb-8">
          {TEAM.slice(0, 2).map((t) => (
            <Mate key={t.whose} face={t.face} whose={t.whose} label={t.label} faceClass="size-12 sm:size-20" />
          ))}
          <div className="relative">
            <BobbinFace face={MINE} label="Your Bobbin" className="size-24 sm:size-32" />
            <span className="absolute top-full left-1/2 mt-3 -translate-x-1/2 type-subhead max-sm:hidden">Yours</span>
          </div>
          {TEAM.slice(2).map((t) => (
            <Mate key={t.whose} face={t.face} whose={t.whose} label={t.label} faceClass="size-12 sm:size-20" />
          ))}
        </div>
        <h2 className="mx-auto mt-8 max-w-4xl type-display-xl text-balance">{TITLE}</h2>
        <p className="mx-auto mt-4 max-w-2xl type-lead text-muted-foreground">Everyone on your team gets one. Yours learns from every decision you make.</p>
      </section>
    </>
  )
}
