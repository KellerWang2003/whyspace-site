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
  // The Decisions panel.
  home: { x: 856, w: 408 },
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
  className,
  children,
}: {
  shot: Shot
  alt: string
  priority?: boolean
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-window bg-layer", className)} style={{ width: SHOT_W, height: SHOT_H }}>
      <Image src={`/app-shots/${shot}.webp`} alt={alt} width={SHOT_W} height={SHOT_H} unoptimized priority={priority} className="absolute inset-0 size-full" />
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-window border" />
    </div>
  )
}

// The Decisions list in the panel of home.webp, and one decision's row in it.
const LIST = { x: 881, y: 320, w: 379, h: 436 }
const ROW = { x: 893, y: 322, w: 355, h: 80, step: 82 }
/** Where a new decision lands in the project Home picture. */
export const HOME_LANDS = { x: ROW.x, y: ROW.y }

/**
 * A project's Home with its Decisions panel. Inside a `group/flow`, `data-landed` makes room for the newest
 * decision: the list slides down one row and the new row, from a second screenshot, shows above it.
 */
export function HomeShot({ priority, className }: { priority?: boolean; className?: string }) {
  return (
    <AppShot shot="home" alt="Whyspace: a project's Home, with its newest decisions on the right" priority={priority} className={className}>
      <div aria-hidden className="absolute overflow-hidden" style={{ left: LIST.x, top: LIST.y, width: LIST.w, height: LIST.h }}>
        <Image src="/app-shots/home-list-new.webp" alt="" width={LIST.w} height={LIST.h} unoptimized className="absolute inset-0 size-full" />
        <Image
          src="/app-shots/home-list.webp"
          alt=""
          width={LIST.w}
          height={LIST.h}
          unoptimized
          className="absolute inset-0 size-full transition-transform duration-700 ease-settle group-data-landed/flow:translate-y-(--row)"
          style={{ "--row": `${ROW.step}px` } as React.CSSProperties}
        />
        <span
          className="absolute rounded-card-inner bg-leaf-wash opacity-0 mix-blend-multiply transition-opacity duration-700 group-data-landed/flow:opacity-100"
          style={{ left: ROW.x - LIST.x, top: ROW.y - LIST.y, width: ROW.w, height: ROW.h }}
        />
      </div>
    </AppShot>
  )
}

/** The Decisions panel alone, with the newest decision in it: the phone's picture of the app. */
export function PanelShot({ className }: { className?: string }) {
  return (
    <Image
      src="/app-shots/home-panel.webp"
      alt="Whyspace: a project's newest decisions"
      width={380}
      height={560}
      unoptimized
      className={cn("h-auto w-full rounded-window border", className)}
    />
  )
}
