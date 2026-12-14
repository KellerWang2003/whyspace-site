"use client"

import Image from "next/image"
import { ArrowUp, BatteryFull, Wifi } from "lucide-react"
import { cn } from "cn"
import { WhyspaceIcon } from "@/components/brand/logo"
import { PlatformGlyph } from "@/components/download/platform-glyph"
import { usePlatform } from "@/components/download/desktop-download"
import { AppMark } from "@/components/story/app"
import { Fit } from "@/components/story/fit"
import { ChatHead } from "@/components/story/tool-snippet"

// Pictures of the desktop app for the download page. The overlay's card and its pill are real screenshots of the
// app's own overlay window (public/app-shots/overlay-card.webp and overlay-pill.webp, drawn at 2x and 4x), with the
// generic team: Maya is you, and Priya decided sign-up asks for email only. The AI chat around them is drawn the
// way the homepage draws one (tool-snippet.tsx). Never our own projects or people (Keller, Dec 6).

// The overlay's real sizes, in the app's own pixels.
const CARD = { w: 340, h: 500 }
const PILL = { w: 48, h: 74 }

/** The folded pill on the screen's edge: the project you're working in and how many things wait. */
export function Pill({ scale = 1, className }: { scale?: number; className?: string }) {
  return (
    <Image
      src="/app-shots/overlay-pill.webp"
      alt="Whyspace's pill on the edge of the screen, with one thing waiting"
      width={PILL.w * scale}
      height={PILL.h * scale}
      unoptimized
      className={cn("block", className)}
    />
  )
}

/** The open card: where you are, and a clash between your decision and Priya's. */
export function OverlayCard({ className }: { className?: string }) {
  return (
    <Image
      src="/app-shots/overlay-card.webp"
      alt="Whyspace's card open beside the chat: a possible misalignment between your decision to ask for a phone number at sign-up and Priya's decision that sign-up asks for email only, with Use Priya's, Use mine, Create a task and Ask Priya why"
      width={CARD.w}
      height={CARD.h}
      unoptimized
      className={cn("block", className)}
    />
  )
}

/** You, in an AI tool, deciding something that goes against a decision of Priya's. The tool stops and asks. */
export function ClashChat({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col overflow-hidden rounded-2xl border bg-paper text-left", className)}>
      <ChatHead tool="ChatGPT" who="Designer" />
      <div className="flex flex-1 flex-col gap-3 p-5 type-body">
        <div className="max-w-4/5 self-end rounded-2xl bg-muted px-3.5 py-2">Let’s ask for a phone number on the sign-up screen.</div>
        <span className="flex w-fit items-center gap-2 rounded-full bg-rose-wash py-1.5 pr-3.5 pl-3 type-label text-destructive">
          <AppMark className="h-3 fill-destructive" />
          Goes against a decision
        </span>
        <p className="max-w-5/6">Priya decided sign-up asks for email only, because people drop off there. Do you want to keep yours, or go with Priya’s?</p>
      </div>
      <div className="mx-5 mb-5 flex items-center justify-between rounded-xl border px-3.5 py-2.5 type-body text-muted-foreground">
        Reply
        <span className="grid size-7 place-items-center rounded-full bg-foreground text-paper">
          <ArrowUp strokeWidth={1.5} className="size-4" />
        </span>
      </div>
    </div>
  )
}

/** The Mac's menu bar, or Windows' taskbar, across the top or bottom of a picture of the screen. */
export function SystemBar({ className }: { className?: string }) {
  const platform = usePlatform()
  const status = (
    <>
      <Wifi strokeWidth={1.5} className="size-4" />
      <BatteryFull strokeWidth={1.5} className="size-4" />
    </>
  )
  if (platform === "windows")
    return (
      <div className={cn("absolute inset-x-0 bottom-0 flex h-10 items-center gap-4 bg-paper/80 px-4 type-body whitespace-nowrap", className)}>
        <PlatformGlyph platform="windows" className="size-4" />
        <span className="ml-auto flex items-center gap-4">
          {status}
          <span className="tabular-nums">9:41 AM</span>
        </span>
      </div>
    )
  return (
    <div className={cn("absolute inset-x-0 top-0 flex h-8 items-center gap-4 bg-paper/70 px-4 type-body whitespace-nowrap", className)}>
      <PlatformGlyph platform="mac" className="size-3.5" />
      <span className="ml-auto flex items-center gap-4">
        {status}
        <span className="tabular-nums">Sun 9:41 AM</span>
      </span>
    </div>
  )
}

// The download page's first picture: a screen on the homepage's painted valley, an AI chat on the left, and the
// overlay's pill on the right edge with its card open beside it, centered on it, as the app opens it.
const SCENE = { w: 880, h: 620 }

/** Your screen: an AI chat, and Whyspace's card open beside it over a clash. */
export function DesktopScene({ className }: { className?: string }) {
  const windows = usePlatform() === "windows"
  // Under the Mac's menu bar, or above Windows' taskbar.
  const top = windows ? 40 : 72
  const pillY = top + CARD.h / 2 - PILL.h / 2
  return (
    <Fit width={SCENE.w} height={SCENE.h} near={{ x: 448, w: 432 }} className={className}>
      <div className="relative isolate size-full overflow-hidden rounded-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/paintings/download-valley.webp"
          alt=""
          width={SCENE.w}
          height={SCENE.h}
          fetchPriority="high"
          decoding="async"
          draggable={false}
          className="pointer-events-none absolute inset-0 -z-10 size-full object-cover brightness-104 contrast-90 saturate-60"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-size-[256px] bg-[url(/paintings/grain.webp)] opacity-50 mix-blend-multiply" />
        <SystemBar />
        <div className="absolute" style={{ left: 40, top: top + 36, width: 400, height: CARD.h - 92 }}>
          <ClashChat className="size-full" />
        </div>
        <div className="absolute" style={{ left: SCENE.w - 12 - PILL.w - 12 - CARD.w, top }}>
          <OverlayCard />
        </div>
        <div className="absolute" style={{ left: SCENE.w - 12 - PILL.w, top: pillY }}>
          <Pill />
        </div>
      </div>
    </Fit>
  )
}

// The three cards' pictures, each drawn at this size and scaled to its card.
const SMALL = { w: 400, h: 300 }

/** A piece of a screen rising from a card's bottom edge. */
function Screen({ children }: { children: React.ReactNode }) {
  return <div className="absolute inset-x-0 top-6 bottom-0 overflow-hidden rounded-t-window border border-b-0 bg-paper/60">{children}</div>
}

/** The pill on the edge of a screen, beside an AI chat, with the pointer resting on it. */
export function PillPicture() {
  return (
    <Fit width={SMALL.w} height={SMALL.h}>
      <Screen>
        <div className="absolute top-6 left-5 h-72 w-64 overflow-hidden rounded-2xl border bg-paper">
          <ChatHead tool="Claude" who="Engineer" />
          <div className="flex flex-col gap-3 p-4 type-body">
            <div className="max-w-5/6 self-end rounded-2xl bg-muted px-3.5 py-2">What should the sign-up form ask for?</div>
            <span className="flex w-fit items-center gap-2 rounded-full bg-leaf-wash py-1.5 pr-3.5 pl-3 type-label">
              <AppMark className="h-3" />
              Read from Whyspace
            </span>
            <p>Only an email. Priya decided that on Nov 26.</p>
          </div>
        </div>
        <div className="absolute top-12 right-7">
          <Pill scale={1.5} />
          <Pointer className="absolute top-21 left-11" />
        </div>
      </Screen>
    </Fit>
  )
}

/** The pointer, as the Mac draws it. */
function Pointer({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 32" aria-hidden className={cn("h-8 w-6 fill-foreground stroke-paper", className)} strokeWidth={1.5} strokeLinejoin="round">
      <path d="M2 2v23l6-6 4 10 4-2-4-9h8z" />
    </svg>
  )
}

/** The notification Whyspace sends when a clash comes while it's in the menu bar (its mark there, with what waits) or off, as the Mac shows it, over the chat the clash came from. */
export function NoticePicture() {
  return (
    <Fit width={SMALL.w} height={SMALL.h}>
      <Screen>
        <div className="absolute inset-x-0 top-0 flex h-7 items-center justify-end gap-3 bg-paper/70 px-4 type-label">
          <span className="flex items-center gap-1">
            <AppMark className="h-2.5 fill-foreground" />
            <span className="tabular-nums">1</span>
          </span>
          <Wifi strokeWidth={1.5} className="size-3.5" />
          <BatteryFull strokeWidth={1.5} className="size-3.5" />
          <span className="tabular-nums">Sun 9:41 AM</span>
        </div>
        <div className="absolute top-40 left-5 h-72 w-72 overflow-hidden rounded-2xl border bg-paper">
          <ChatHead tool="ChatGPT" who="Designer" />
          <div className="flex flex-col gap-3 p-4 type-body">
            <div className="max-w-5/6 self-end rounded-2xl bg-muted px-3.5 py-2">Let’s ask for a phone number on the sign-up screen.</div>
          </div>
        </div>
        <div className="absolute top-9 right-3 flex w-80 items-start gap-3 rounded-3xl border bg-paper p-3.5">
          <WhyspaceIcon className="size-9" />
          <div className="min-w-0 flex-1 type-body">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">Possible misalignment</span>
              <span className="text-muted-foreground">now</span>
            </div>
            <p className="mt-0.5">Asking for a phone number adds a step at sign-up, but sign-up was kept to email only because people drop off there.</p>
          </div>
        </div>
      </Screen>
    </Fit>
  )
}

/** The overlay's shortcut, in the visitor's computer's keys. */
export function ShortcutPicture() {
  const keys = usePlatform() === "windows" ? ["Ctrl", "Shift", "Y"] : ["⌘", "⇧", "Y"]
  return (
    <Fit width={SMALL.w} height={SMALL.h}>
      <div className="absolute inset-0 flex items-center justify-center gap-3 pb-6">
        {keys.map((k) => (
          <kbd key={k} className="grid h-20 min-w-20 place-items-center rounded-2xl border border-b-4 bg-paper px-4 font-sans text-display">
            {k}
          </kbd>
        ))}
      </div>
    </Fit>
  )
}
