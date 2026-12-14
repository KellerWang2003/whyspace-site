// Drawn pictures of how Whyspace works, in place of screenshots (Keller, Dec 10: "more abstract graphics"). They're
// built from the site's own parts: the generic team's photos, each person's AI tool as a small mark on their face,
// decision rows, chat bubbles and painted card washes. The first look at the app on each page stays a real
// screenshot (Keller, Dec 10: "should still be the product of the app"); these are the rest.
//
// Inside a scene, each part rises in once the card scrolls in (`Part`, staggered by `at`), and someone at work shows
// typing dots that breathe. With reduced motion everything simply shows.
import Image from "next/image"
import { FileText, PenTool, Pin, Presentation } from "lucide-react"
import { cn } from "cn"
import { CardWash, type WashColor } from "@/components/brand/paint"
import { WhyspaceIcon } from "@/components/brand/logo"
import { ToolMark } from "@/components/tool-mark"
import { BobbinFace } from "@/components/story/bobbin-face"
import { DECISIONS } from "@/components/story/data"

const D = DECISIONS

/* ------------------------------------------------------------------ parts */

// The generic team (public/people). Never letters in place of a face (Keller, Dec 10).
export type Who = "priya" | "dana" | "sam" | "maya" | "lena" | "you"

export function Face({ who, className }: { who: Who; className?: string }) {
  return <Image src={`/people/${who}.webp`} alt="" width={96} height={96} unoptimized className={cn("size-9 shrink-0 rounded-full border-2 border-paper object-cover", className)} />
}

/** Typing dots that breathe, for someone at work right now. */
export function Typing({ className }: { className?: string }) {
  return (
    <span className={cn("flex w-fit gap-0.5 rounded-full border bg-paper px-1.5 py-1", className)}>
      {[0, 1, 2].map((k) => (
        <span key={k} className="size-1 animate-breathe rounded-full bg-primary" style={{ animationDelay: `${k * 300}ms` }} />
      ))}
    </span>
  )
}

/** A person and the AI tool they're working in: their face, with the tool's mark on its corner. */
export function Agent({ who, tool, typing, className, face }: { who: Who; tool: string; typing?: boolean; className?: string; face?: string }) {
  return (
    <span className={cn("relative inline-block shrink-0", className)}>
      <Face who={who} className={face} />
      <span className="absolute -right-1.5 -bottom-1 grid size-1/2 place-items-center rounded-full border bg-paper">
        <ToolMark name={tool} className="size-3/5" />
      </span>
      {typing && <Typing className="absolute -top-2 -right-4" />}
    </span>
  )
}

/** One decision, as a row in the team's record: the mark, the decision and the tool it was said in. */
export function DecisionRow({ i, className }: { i: number; className?: string }) {
  const d = D[i]
  return (
    <div className={cn("flex items-center gap-3 rounded-xl border bg-paper px-3.5 py-2.5 type-body", className)}>
      <span className="type-label text-primary">●</span>
      <span className="min-w-0 truncate">{d.title}</span>
      <ToolMark name={d.tool} className="ml-auto size-4 shrink-0" />
    </div>
  )
}

/** A part of a scene that rises in after its card does, `at` steps of 150 ms later. */
function Part({ at = 0, className, style, children }: { at?: number; className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div className={cn("in-data-[reveal=in]:animate-rise motion-reduce:in-data-[reveal=in]:animate-none", className)} style={{ animationDelay: `${300 + at * 150}ms`, ...style }}>
      {children}
    </div>
  )
}

function Said({ who, text, mine, at }: { who: Who; text: string; mine?: boolean; at: number }) {
  return (
    <Part at={at} className={cn("flex items-end gap-2.5", mine && "flex-row-reverse")}>
      <Face who={who} />
      <p className={cn("max-w-72 rounded-2xl px-4 py-2.5 type-body", mine ? "bg-muted" : "border bg-paper")}>{text}</p>
    </Part>
  )
}

function BobbinSaid({ at, children }: { at: number; children: React.ReactNode }) {
  return (
    <Part at={at} className="flex items-end gap-2.5">
      <BobbinFace className="size-9 shrink-0" />
      <div className="max-w-96 rounded-2xl border bg-paper px-4 py-3 type-body">{children}</div>
    </Part>
  )
}

/** What your Bobbin logged, as the slip it leaves under a message. */
function Slip({ i, at, className }: { i: number; at: number; className?: string }) {
  return (
    <Part at={at} className={cn("rounded-2xl border bg-paper p-4", className)}>
      <span className="flex w-fit items-center gap-2 rounded-full bg-leaf-wash py-1 pr-3 pl-1.5 type-label">
        <BobbinFace className="size-4.5" />
        Logged by your Bobbin
      </span>
      <p className="mt-2.5 flex items-baseline gap-2 type-heading">
        <span className="type-label text-primary">●</span>
        {D[i].title}
      </p>
    </Part>
  )
}

/* ------------------------------------------------------------------ the scenes */

// Ask your Bobbin: it answers from what the team decided, and shows the decision.
function Ask() {
  return (
    <div className="flex w-120 flex-col gap-4">
      <Said who="you" text="Why does sign-up only ask for an email?" mine at={0} />
      <BobbinSaid at={1}>
        Priya decided it on Nov 28. People were dropping off at the phone field.
        <DecisionRow i={1} className="mt-3" />
      </BobbinSaid>
    </div>
  )
}

// A team chat: someone settles it, and the Bobbin logs it under the message.
function Logs() {
  return (
    <div className="flex w-120 flex-col gap-3.5">
      <Said who="priya" text="Where should pricing live on the site?" at={0} />
      <Said who="maya" text="Let’s put it in the main nav." mine at={1} />
      <Slip i={5} at={2} className="ml-12" />
    </div>
  )
}

// Catching up: two sentences on what changed since you looked, then what's new.
function CatchUp() {
  return (
    <div className="flex w-120 flex-col gap-2.5">
      <Part at={0} className="rounded-2xl border bg-paper p-4">
        <p className="type-label font-normal text-muted-foreground">Since you looked</p>
        <div className="mt-2.5 flex gap-3">
          <BobbinFace className="size-8 shrink-0" />
          <p className="type-body">You and Priya added 3 decisions, and Dana updated the pricing doc.</p>
        </div>
      </Part>
      {[0, 4, 2].map((r, k) => (
        <Part key={r} at={k + 1}>
          <DecisionRow i={r} />
        </Part>
      ))}
    </div>
  )
}

// How much your Bobbin does: answer, draft, or stay off.
function Settings() {
  const options = ["Answer from my decisions", "Draft a reply for me", "Stay off"]
  return (
    <div className="flex w-110 flex-col items-center gap-5">
      <Part at={0}>
        <BobbinFace className="size-20" />
      </Part>
      <div className="flex w-full flex-col gap-2">
        {options.map((o, k) => (
          <Part key={o} at={k + 1} className={cn("flex items-center gap-3 rounded-xl border bg-paper px-4 py-3 type-body", k === 0 && "border-primary")}>
            <span className={cn("grid size-4.5 place-items-center rounded-full border", k === 0 && "border-primary")}>{k === 0 && <span className="size-2.5 rounded-full bg-primary" />}</span>
            {o}
          </Part>
        ))}
      </div>
    </div>
  )
}

// A project's short doc: where it stands, and what's still open.
function Doc() {
  return (
    <Part at={0} className="w-110 rounded-2xl border bg-paper p-6">
      <div className="flex items-center gap-2.5">
        <WhyspaceIcon flat className="size-6" />
        <p className="type-heading">Where it stands</p>
      </div>
      <p className="mt-4 type-body">The beta launches March 3. Sign-up asks for email only, and onboarding ships before search.</p>
      <p className="mt-5 type-label font-normal text-muted-foreground">Still open</p>
      <Part at={1} className="mt-2 flex items-center gap-3 rounded-xl border px-3.5 py-2.5 type-body">
        <span className="type-label">○</span>
        Should the free plan keep three projects?
      </Part>
      <Part at={2} className="mt-5 flex items-center gap-2 type-label font-normal text-muted-foreground">
        <span className="flex -space-x-2">
          <Face who="priya" className="size-6" />
          <Face who="sam" className="size-6" />
        </span>
        Kept current as the work changes
      </Part>
    </Part>
  )
}

// Who's on what: each teammate, the AI tool they're in and what they're doing, right now.
function WhoIsOn() {
  const rows: { who: Who; tool: string; name: string; on: string }[] = [
    { who: "sam", tool: "Codex", name: "Sam", on: "Building the sign-up form" },
    { who: "dana", tool: "ChatGPT", name: "Dana", on: "Writing the launch email" },
    { who: "maya", tool: "Gemini", name: "Maya", on: "Drawing the onboarding screens" },
  ]
  return (
    <div className="flex w-110 flex-col gap-2.5">
      {rows.map((r, k) => (
        <Part key={r.who} at={k} className="flex items-center gap-4 rounded-2xl border bg-paper py-3.5 pr-4 pl-3.5">
          <Agent who={r.who} tool={r.tool} face="size-10" />
          <div className="min-w-0">
            <p className="type-body font-medium">{r.name}</p>
            <p className="truncate type-body text-muted-foreground">{r.on}</p>
          </div>
          <Typing className="ml-auto" />
        </Part>
      ))}
    </div>
  )
}

// All your projects: the ones you're in every day pinned first.
function AllProjects() {
  const projects: { name: string; color: WashColor; pinned?: boolean; when: string }[] = [
    { name: "Mobile app", color: "sky", pinned: true, when: "Updated 5 min ago" },
    { name: "Holiday campaign", color: "apricot", pinned: true, when: "Updated an hour ago" },
    { name: "Help center", color: "leaf", when: "Updated yesterday" },
    { name: "Customer panel", color: "lavender", when: "Updated Monday" },
  ]
  return (
    <div className="grid w-120 grid-cols-2 gap-3">
      {projects.map((p, k) => (
        <Part key={p.name} at={k} className="relative isolate overflow-hidden rounded-2xl border bg-paper p-4">
          <CardWash color={p.color} seed={k + 4} className="opacity-70" />
          <div className="flex items-start justify-between gap-2">
            <p className="type-heading">{p.name}</p>
            <Pin strokeWidth={1.5} className={cn("size-4 shrink-0", p.pinned ? "fill-foreground" : "text-muted-foreground")} />
          </div>
          <p className="mt-8 type-label font-normal text-muted-foreground">{p.when}</p>
        </Part>
      ))}
    </div>
  )
}

// Every version kept: who changed it, in which tool, and the way back.
function History() {
  const v: { who: Who; tool: string; title: string; when: string }[] = [
    { who: "dana", tool: "Perplexity", title: "The free plan keeps two projects", when: "Nov 24" },
    { who: "priya", tool: "Claude", title: "The free plan keeps five projects", when: "Dec 2" },
    { who: "sam", tool: "ChatGPT", title: "The free plan keeps three projects", when: "Today" },
  ]
  return (
    <div className="relative h-80 w-130">
      {v.map((x, k) => (
        <Part key={x.when} at={k} className="absolute w-104 rounded-2xl border bg-paper p-4" style={{ left: k * 32, top: k * 84 }}>
          <div className="flex items-center gap-3 type-label font-normal text-muted-foreground">
            <Agent who={x.who} tool={x.tool} face="size-7" />
            <span>{x.when}</span>
            {k === 2 ? <span className="ml-auto text-primary">● Decided</span> : <span className="ml-auto underline">Bring back</span>}
          </div>
          <p className={cn("mt-2.5 type-heading", k < 2 && "text-muted-foreground line-through decoration-1")}>{x.title}</p>
        </Part>
      ))}
    </div>
  )
}

// Files stay with the work: a thread's shelf of what it was built from.
function Files() {
  const files = [
    { icon: PenTool, name: "Onboarding flow", kind: "Figma file", who: "maya" as Who },
    { icon: Presentation, name: "Clickable prototype", kind: "Link", who: "sam" as Who },
    { icon: FileText, name: "Interview notes", kind: "Doc", who: "priya" as Who },
  ]
  return (
    <div className="w-120">
      <Part at={0} className="flex items-center gap-2 type-body font-medium">
        <span className="size-2 rounded-full bg-rose" />
        Onboarding
        <span className="font-normal text-muted-foreground">· 3 files</span>
      </Part>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {files.map((f, k) => (
          <Part key={f.name} at={k + 1} className="flex h-40 flex-col rounded-2xl border bg-paper p-4">
            <f.icon strokeWidth={1.5} className="size-6" />
            <p className="mt-auto type-body font-medium text-balance">{f.name}</p>
            <div className="mt-2 flex items-center gap-2 type-label font-normal text-muted-foreground">
              <Face who={f.who} className="size-5 border" />
              {f.kind}
            </div>
          </Part>
        ))}
      </div>
    </div>
  )
}

export const SCENES = { ask: Ask, logs: Logs, catchUp: CatchUp, settings: Settings, doc: Doc, who: WhoIsOn, all: AllProjects, history: History, files: Files }
export type SceneName = keyof typeof SCENES

/** A card's drawn picture, centered in the box the card gives it, a step bigger than the app’s own size. */
export function DrawnScene({ scene }: { scene: SceneName }) {
  const S = SCENES[scene]
  return (
    <div className="flex size-full items-center justify-center pb-6">
      <div className="scale-125">
        <S />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ homepage: every project at a glance */

const LANES: { name: string; color: WashColor; agents: { who: Who; tool: string; typing?: boolean }[]; rows: number[] }[] = [
  {
    name: "Mobile app",
    color: "sky",
    agents: [
      { who: "sam", tool: "Codex", typing: true },
      { who: "priya", tool: "Claude" },
      { who: "maya", tool: "Gemini", typing: true },
    ],
    rows: [0, 3],
  },
  {
    name: "Holiday campaign",
    color: "apricot",
    agents: [
      { who: "dana", tool: "ChatGPT", typing: true },
      { who: "lena", tool: "Perplexity" },
    ],
    rows: [5, 4],
  },
  { name: "Help center", color: "leaf", agents: [{ who: "you", tool: "Claude", typing: true }], rows: [7] },
]

/** One card per project: who's at work in it right now, each in their AI tool, and what's new since you looked. */
export function ProjectLanes({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Your projects side by side, each with the teammates and agents at work in it and the decisions that are new since you looked."
      className={cn("grid gap-4 lg:grid-cols-3 lg:gap-6", className)}
    >
      {LANES.map((p, i) => (
        <div key={p.name} className="relative isolate flex min-h-80 flex-col overflow-hidden rounded-card border bg-paper p-6 sm:p-7">
          <CardWash color={p.color} seed={i + 3} />
          <div className="flex items-center justify-between gap-3">
            <p className="type-title">{p.name}</p>
            <span className="shrink-0 rounded-full bg-paper px-2.5 py-1 type-label font-normal whitespace-nowrap">{p.rows.length + 1} new</span>
          </div>
          <p className="mt-6 type-label font-normal text-muted-foreground">At work now</p>
          <div className="mt-3 flex gap-5">
            {p.agents.map((a, k) => (
              <Part key={a.who} at={k}>
                <Agent who={a.who} tool={a.tool} typing={a.typing} face="size-11" />
              </Part>
            ))}
          </div>
          <div className="mt-auto flex flex-col gap-2 pt-10">
            <p className="type-label font-normal text-muted-foreground">Since you looked</p>
            {p.rows.map((r, k) => (
              <Part key={r} at={k + 2} className={cn(k > 0 && "opacity-60")}>
                <DecisionRow i={r} />
              </Part>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
