"use client"

import { ArrowUp, BatteryFull, ChevronRight, Wifi } from "lucide-react"
import { cn } from "cn"
import { WhyspaceIcon } from "@/components/brand/logo"
import { PlatformGlyph } from "@/components/download/platform-glyph"
import { usePlatform } from "@/components/download/desktop-download"

// Pictures of the desktop app for the download page: Whyspace's overlay over a generic AI chat, with a
// generic team's decisions. Never our own projects or people (Keller, Dec 6).

/** The folded pill on the screen's edge: the mark, the project you're in, how many decisions it has. */
export function Pill({ className }: { className?: string }) {
  return (
    <div className={cn("flex w-11 flex-col items-center gap-2 rounded-full border bg-paper py-2.5", className)}>
      <WhyspaceIcon flat className="size-6" />
      <span className="grid size-7 place-items-center rounded-md bg-sample-project type-label font-semibold text-paper">
        M
      </span>
      <span className="type-body font-semibold tabular-nums">3</span>
    </div>
  )
}

function Decided({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 border-t py-2.5 type-body">
      <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
      <span>{children}</span>
    </div>
  )
}

/** The open panel: where you are, a clash, the latest decisions. */
export function Panel({ className, clash = true }: { className?: string; clash?: boolean }) {
  return (
    <div className={cn("w-72 rounded-2xl border bg-paper p-3 text-left", className)}>
      <div className="flex items-center gap-2 px-1 pb-3 type-body">
        <WhyspaceIcon flat className="size-5" />
        <span className="grid size-4 place-items-center rounded-tile bg-sample-project text-tile font-semibold text-paper">
          M
        </span>
        <span className="font-medium">Mobile app</span>
        <ChevronRight strokeWidth={1.5} className="size-3.5 text-muted-foreground" />
        <span className="text-muted-foreground">Onboarding</span>
      </div>
      {clash && (
        <div className="mb-2 rounded-xl bg-muted p-3 type-body">
          <span className="type-label text-destructive">Goes against</span>
          <p className="mt-1">Sign-up asks for email only</p>
          <div className="mt-3 flex gap-2">
            <span className="rounded-md bg-paper px-2.5 py-1 type-label">Keep it</span>
            <span className="rounded-md bg-paper px-2.5 py-1 type-label">Change it</span>
          </div>
        </div>
      )}
      <div className="px-1">
        <Decided>Free plan keeps three projects</Decided>
        <Decided>Launch on the 14th</Decided>
        <Decided>Onboarding is three screens</Decided>
      </div>
    </div>
  )
}

/** A generic AI chat window, stopping before it goes against a decision. */
export function AiChat({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col overflow-hidden rounded-xl border bg-paper text-left", className)}>
      <div className="flex h-9 items-center gap-1.5 border-b px-3">
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="ml-3 type-body text-muted-foreground">AI chat</span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 type-body">
        <div className="max-w-3/4 self-end rounded-2xl bg-muted px-3.5 py-2.5">Add a phone number field to sign-up.</div>
        <div className="max-w-5/6">
          Before I do: your team decided sign-up asks for email only. Should I change that decision, or keep it?
        </div>
        <div className="mt-auto flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-muted-foreground">
          Reply
          <span className="grid size-6 place-items-center rounded-full bg-foreground text-paper">
            <ArrowUp strokeWidth={1.5} className="size-3.5" />
          </span>
        </div>
      </div>
    </div>
  )
}

/** Whyspace's notification when something goes against a decision. */
export function Notice({ className }: { className?: string }) {
  return (
    <div className={cn("flex w-80 items-start gap-3 rounded-2xl border bg-paper p-3.5 text-left", className)}>
      <WhyspaceIcon flat className="size-8 shrink-0" />
      <div className="type-body">
        <div className="flex justify-between gap-2">
          <span className="font-medium">Goes against a decision</span>
          <span className="text-muted-foreground">now</span>
        </div>
        <p className="mt-0.5 text-muted-foreground">
          Asking for a phone number at sign-up goes against “Sign-up asks for email only”.
        </p>
      </div>
    </div>
  )
}

/** The Mac's menu bar, or Windows' taskbar, with Whyspace's mark in it. */
export function SystemBar({ className, compact = false }: { className?: string; compact?: boolean }) {
  const platform = usePlatform()
  const mark = (
    <span className="flex items-center gap-1.5 rounded-md bg-foreground/10 px-1.5 py-0.5">
      <WhyspaceIcon flat className="size-4" />
      <span className="type-label font-semibold tabular-nums">3</span>
    </span>
  )
  const status = (
    <>
      <Wifi strokeWidth={1.5} className="size-4" />
      <BatteryFull strokeWidth={1.5} className="size-4" />
    </>
  )
  if (platform === "windows") {
    return (
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 flex h-10 items-center gap-4 border-t bg-paper/70 px-3 type-body whitespace-nowrap",
          className,
        )}
      >
        <PlatformGlyph platform="windows" className="size-4" />
        <span className="font-semibold">AI chat</span>
        <span className="ml-auto">{mark}</span>
        {status}
        <span>9:41</span>
      </div>
    )
  }
  return (
    <div
      className={cn(
        "absolute inset-x-0 top-0 flex h-8 items-center gap-4 border-b bg-paper/70 px-3 type-body whitespace-nowrap",
        className,
      )}
    >
      <PlatformGlyph platform="mac" className="size-3.5" />
      <span className="font-semibold">AI chat</span>
      {!compact && <span className="text-muted-foreground">File</span>}
      {!compact && <span className="text-muted-foreground">Edit</span>}
      <span className="ml-auto">{mark}</span>
      {status}
      <span>Tue 9:41</span>
    </div>
  )
}

/** A desktop: an AI chat window, with Whyspace's panel open beside the pill on the right edge. */
export function DesktopScene({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Whyspace's panel open beside an AI chat, showing a clash and the team's latest decisions"
      className={cn("relative overflow-hidden rounded-3xl border bg-muted", className)}
    >
      <SystemBar />
      <AiChat className="absolute top-16 bottom-12 left-1/16 w-1/2" />
      <Panel className="absolute top-20 right-1/12" />
      <Pill className="absolute top-24 right-4" />
    </div>
  )
}
