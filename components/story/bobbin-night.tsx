"use client"
// What Bobbin is for (Keller, Dec 7): your teammate is online while you're offline, and your Bobbin answers her
// for you. One still picture, split down the middle: Dana's morning on the left, with her chat; your midnight on
// the right, with your Bobbin up on your card. Nothing in it moves or grows while you read it. A phone stacks the
// two halves. The chat is drawn, not a screenshot: the answer first, then the decision it's from, then why it
// answered.
import { Moon, Sun } from "lucide-react"
import { cn } from "cn"
import { PaintedFill } from "@/components/brand/painted-fill"
import { BobbinFace, MINE } from "@/components/story/bobbin-face"
import { Fit } from "@/components/story/fit"
import { valleyDay, valleyNightDetail } from "@/components/story/landscape-detail"

function Day({ seed = 4, className }: { seed?: number; className?: string }) {
  return <PaintedFill color="field-valley-day-detail" seed={seed} paint={(w, h) => valleyDay(w, h, seed)} className={className} />
}
function Night({ seed = 6, className }: { seed?: number; className?: string }) {
  return <PaintedFill color="field-valley-night-detail" seed={seed} paint={(w, h) => valleyNightDetail(w, h, seed)} className={className} />
}

function Avatar({ initial, className }: { initial: string; className?: string }) {
  return (
    <span aria-hidden className={cn("grid size-8 shrink-0 place-items-center rounded-full bg-muted type-label text-muted-foreground", className)}>
      {initial}
    </span>
  )
}

function Message({ initial, who, time, children }: { initial: string; who: string; time: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <Avatar initial={initial} />
      <div>
        <p className="flex items-baseline gap-2">
          <span className="type-body font-medium">{who}</span>
          <span className="type-label text-muted-foreground tabular-nums">{time}</span>
        </p>
        <p className="mt-0.5 type-body">{children}</p>
      </div>
    </div>
  )
}

/** Your Bobbin's answer: the answer, the decision it's from, and when it answered. It never says "you" inside
    Dana's chat, where it would read as her (Keller, Dec 7). */
function BobbinAnswer() {
  return (
    <div className="flex gap-3">
      <BobbinFace face={MINE} joy className="size-8 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="flex items-baseline gap-2">
          <span className="type-body font-medium">Your Bobbin</span>
          <span className="type-label text-muted-foreground tabular-nums">09:42</span>
        </p>
        <p className="mt-0.5 type-body">Three. That was decided yesterday.</p>
        <div className="mt-2.5 rounded-lg border bg-paper px-3.5 py-3">
          <p className="flex items-center gap-1.5 type-label text-primary">
            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
            Decided
          </p>
          <p className="mt-1 type-body font-medium">The free plan keeps three projects</p>
        </div>
        <p className="mt-2 flex items-center gap-1.5 type-label text-muted-foreground">
          <Moon aria-hidden strokeWidth={1.5} className="size-3.5" />
          Answered at 00:42 in San Francisco
        </p>
      </div>
    </div>
  )
}

/** Dana's chat: her question, your Bobbin's answer, her thanks. */
function Chat({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-window border bg-paper text-left", className)}>
      <div className="flex flex-col gap-5 p-5">
        <Message initial="D" who="Dana" time="09:42">
          How many projects does the free plan keep?
        </Message>
        <BobbinAnswer />
        <Message initial="D" who="Dana" time="09:45">
          Thanks. That unblocks the paywall.
        </Message>
      </div>
    </div>
  )
}

/** One person's place: who, whether they're online, and the time where they are. */
function Place({ initial, name, city, time, online, className, children }: { initial: string; name: string; city: string; time: string; online?: boolean; className?: string; children?: React.ReactNode }) {
  const Icon = online ? Sun : Moon
  return (
    <div className={cn("relative w-52 rounded-window border bg-paper p-3.5 text-left", className)}>
      {children}
      <div className="flex items-center gap-2.5">
        <Avatar initial={initial} />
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

const dana = <Place initial="D" name="Dana" city="Berlin" time="09:42" online />
const you = (
  <Place initial="Y" name="You" city="San Francisco" time="00:42">
    {/* Your Bobbin sits on your card: it's up while you aren't. */}
    <BobbinFace face={MINE} className="absolute bottom-full left-1/2 size-24 -translate-x-1/2 translate-y-3" />
  </Place>
)

// The scene is laid out in a box this size, and scales to the card's width.
const BOX = { w: 1360, h: 660 }

export function NightScene({ className }: { className?: string }) {
  return (
    <div role="img" aria-label="Dana, online at 09:42 in Berlin, asks how many projects the free plan keeps. You're offline at 00:42 in San Francisco, so your Bobbin answers from your decision, and she carries on." className={className}>
      {/* Wide: one card, day on the left fading into night on the right. */}
      <div className="relative isolate overflow-hidden rounded-card max-md:hidden">
        <Night className="-z-10" />
        <Day className="-z-10 mask-r-from-42% mask-r-to-58%" />
        <Fit width={BOX.w} height={BOX.h}>
          <div className="absolute inset-y-0 left-0 flex w-1/2 items-center justify-center gap-5 px-6">
            <div className="mb-auto shrink-0 pt-16">{dana}</div>
            <Chat className="w-100 shrink-0" />
          </div>
          <div className="absolute inset-y-0 right-0 flex w-1/2 items-center justify-center pt-24">{you}</div>
        </Fit>
      </div>
      {/* A phone: her morning, then your night. */}
      <div className="flex flex-col gap-2 md:hidden">
        <div className="relative isolate flex flex-col gap-4 overflow-hidden rounded-card p-4 pt-6">
          <Day className="-z-10" />
          {dana}
          <Chat />
        </div>
        <div className="relative isolate flex justify-center overflow-hidden rounded-card px-4 pt-28 pb-8">
          <Night className="-z-10" />
          {you}
        </div>
      </div>
    </div>
  )
}
