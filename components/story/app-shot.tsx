import Image from "next/image"
import { cn } from "cn"
import type { Near } from "@/components/story/fit"

// Pictures of the app are real screenshots of the app itself, never drawings, so they always match its newest
// design. They come from the app's own code running on test data with a generic team (Acme, Mobile app), taken
// at SHOT_W x SHOT_H and saved at twice that in public/app-shots. Places inside a picture are in its own units.

export const SHOT_W = 1264
export const SHOT_H = 760

/** The whole windows there are pictures of. */
export type Shot = "home" | "decisions" | "board" | "chats"

/** The part of each window a phone shows (see Fit's `near`): the part the picture is there for. */
export const NEAR: Record<Shot, Near> = {
  // Latest updates, with its list of decisions.
  home: { x: 270, w: 620 },
  // The table: the thread, the decision and its mark.
  decisions: { x: 262, w: 600 },
  // The first project, and the start of the next.
  board: { x: 232, w: 440 },
  // The conversation, up to the end of the decision's words.
  chats: { x: 496, w: 520 },
}

export function AppShot({
  shot,
  alt,
  priority,
  fetchPriority,
  className,
  children,
}: {
  shot: Shot
  alt: string
  priority?: boolean
  fetchPriority?: "high" | "low" | "auto"
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-window bg-layer", className)} style={{ width: SHOT_W, height: SHOT_H }}>
      <Image
        src={`/app-shots/${shot}.webp`}
        alt={alt}
        width={SHOT_W}
        height={SHOT_H}
        unoptimized
        preload={priority}
        fetchPriority={priority ? undefined : fetchPriority}
        className="absolute inset-0 size-full"
      />
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-window border" />
    </div>
  )
}

// In home.webp, Latest updates' sentence with its count, and its list of decisions under it. Taken with the
// Mac app's title bar (its three lights drawn in, since macOS draws them), and with the list open.
// Its sentence (here and in home-top-new and home-panel) is the kind Bobbin writes, saying what changed: the
// shots were taken with AI off, which shows only counts, so retakes need Bobbin's sentence painted back in.
const TOP = { x: 280, y: 150, w: 600, h: 222 }
const LIST = { x: 280, y: 372, w: 600, h: 212 }
const ROW = { x: 292, y: 378, w: 576, h: 32 }
/** Where a new decision lands in the project Home picture. */
export const HOME_LANDS = { x: ROW.x, y: ROW.y }

/**
 * A project's Home with Latest updates open. Inside a `group/flow`, `data-landed` brings in the newest decision:
 * the sentence and its count turn into the ones from a second screenshot, and the list slides down one row to
 * show the new decision at its top.
 */
export function HomeShot({ priority, fetchPriority, className }: { priority?: boolean; fetchPriority?: "high" | "low" | "auto"; className?: string }) {
  return (
    <AppShot shot="home" alt="Whyspace: a project's Home, with its latest decisions" priority={priority} fetchPriority={fetchPriority} className={className}>
      <Image
        aria-hidden
        src="/app-shots/home-top-new.webp"
        alt=""
        width={TOP.w}
        height={TOP.h}
        unoptimized
        className="absolute opacity-0 transition-opacity duration-700 ease-settle group-data-landed/flow:opacity-100"
        style={{ left: TOP.x, top: TOP.y, width: TOP.w, height: TOP.h }}
      />
      <div aria-hidden className="absolute overflow-hidden" style={{ left: LIST.x, top: LIST.y, width: LIST.w, height: LIST.h }}>
        <Image src="/app-shots/home-list-new.webp" alt="" width={LIST.w} height={LIST.h} unoptimized className="absolute inset-0 size-full" />
        <Image
          src="/app-shots/home-list.webp"
          alt=""
          width={LIST.w}
          height={LIST.h}
          unoptimized
          className="absolute inset-0 size-full transition-transform duration-700 ease-settle group-data-landed/flow:translate-y-(--row)"
          style={{ "--row": `${ROW.h}px` } as React.CSSProperties}
        />
        <span
          className="absolute rounded-card-inner bg-leaf-wash opacity-0 mix-blend-multiply transition-opacity duration-700 group-data-landed/flow:opacity-100"
          style={{ left: ROW.x - LIST.x, top: ROW.y - LIST.y, width: ROW.w, height: ROW.h }}
        />
      </div>
    </AppShot>
  )
}

/** Latest updates alone, with the newest decision in it: the phone's picture of the app. */
export function PanelShot({ fetchPriority, className }: { fetchPriority?: "high" | "low" | "auto"; className?: string }) {
  return (
    <Image
      src="/app-shots/home-panel.webp"
      alt="Whyspace: a project's latest updates and newest decisions"
      width={604}
      height={500}
      unoptimized
      fetchPriority={fetchPriority}
      className={cn("h-auto w-full rounded-window border", className)}
    />
  )
}
