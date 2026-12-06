import { ArrowLeftRight, ArrowUpRight, Bot, CircleCheck, FileText, GitMerge, GitPullRequest, Hash, MessageCircle, Search, Sun } from "lucide-react"
import { cn } from "cn"
import { WhyspaceIcon } from "@/components/brand/logo"
import { ToolMark } from "@/components/tool-mark"

// A still picture of the app's Active projects board (whyspace-app src/renderer/src/app/board-card.tsx):
// a card per project with Since you looked, Needs you, Who's on what and Today. Generic teams only.

type Person = { role: string; on: string; tool: string; now?: boolean }
type Event = { at: string; kind: "decision" | "merged" | "done" | "artifact" | "pr"; text: string; by: string }
type Board = {
  name: string
  color: string
  since: string
  needs: { kind: "clash" | "tool" | "review"; text: string; action: string }[]
  people: Person[]
  today: Event[]
}

const BOARDS: Board[] = [
  {
    name: "Mobile app",
    color: "#7FB069",
    since: "The designer moved onboarding before search, and the payment fix merged.",
    needs: [
      { kind: "clash", text: "Launch date goes against the release plan", action: "Settle" },
      { kind: "tool", text: "3 decisions from the PM's AI chat", action: "Look over" },
    ],
    people: [
      { role: "Designer", on: "Onboarding screens", tool: "Claude", now: true },
      { role: "Engineer", on: "Payment retry", tool: "GitHub Copilot", now: true },
      { role: "PM", on: "Beta checklist", tool: "ChatGPT" },
    ],
    today: [
      { at: "11:42", kind: "decision", text: "Launch the beta on March 3.", by: "D" },
      { at: "10:15", kind: "merged", text: "Fix payment retry", by: "E" },
      { at: "9:30", kind: "done", text: "Write the release notes", by: "P" },
      { at: "9:02", kind: "decision", text: "Ship onboarding before search.", by: "D" },
    ],
  },
  {
    name: "Website",
    color: "#E8A87C",
    since: "Pricing moved into the main nav. Nothing else changed.",
    needs: [{ kind: "review", text: "New pricing page", action: "Review" }],
    people: [
      { role: "Marketer", on: "Pricing page copy", tool: "Gemini", now: true },
      { role: "Engineer", on: "Docs search", tool: "Codex" },
    ],
    today: [
      { at: "11:05", kind: "decision", text: "Put pricing in the main nav.", by: "M" },
      { at: "10:20", kind: "pr", text: "New pricing page", by: "E" },
      { at: "9:50", kind: "artifact", text: "Homepage draft", by: "M" },
    ],
  },
  {
    name: "Launch",
    color: "#9B8FD9",
    since: "The launch post is half written, and the date is set for March 3.",
    needs: [],
    people: [{ role: "Marketer", on: "Launch post", tool: "Claude", now: true }],
    today: [
      { at: "10:48", kind: "decision", text: "Announce on March 3 at 9 AM.", by: "M" },
      { at: "10:02", kind: "artifact", text: "Launch post outline", by: "M" },
    ],
  },
  {
    name: "Onboarding",
    color: "#6FB3C9",
    since: "Two new welcome screens are ready to look at.",
    needs: [],
    people: [{ role: "Designer", on: "Welcome screens", tool: "Perplexity" }],
    today: [{ at: "9:15", kind: "artifact", text: "Welcome screens", by: "D" }],
  },
]

const NEED_ICON = {
  clash: <ArrowLeftRight strokeWidth={1.5} className="size-4 text-muted-foreground" />,
  tool: <Bot strokeWidth={1.5} className="size-4 text-muted-foreground" />,
  review: <GitPullRequest strokeWidth={1.5} className="size-4 text-muted-foreground" />,
}

function Mark({ kind }: { kind: Event["kind"] }) {
  if (kind === "decision") return <span className="size-2.5 rounded-full bg-primary" />
  const Icon = { merged: GitMerge, done: CircleCheck, artifact: FileText, pr: GitPullRequest }[kind]
  return <Icon strokeWidth={1.5} className="size-3.5 text-muted-foreground" />
}

function Face({ letter, className }: { letter: string; className?: string }) {
  return (
    <span className={cn("flex shrink-0 items-center justify-center rounded-full bg-muted font-medium text-muted-foreground", className)}>
      {letter}
    </span>
  )
}

function Caption({ children, right }: { children: React.ReactNode; right?: string }) {
  return (
    <p className="flex shrink-0 justify-between px-0.5 pt-4 pb-1.5 text-xs text-muted-foreground first:pt-1">
      <span>{children}</span>
      {right && <span>{right}</span>}
    </p>
  )
}

function Card({ b }: { b: Board }) {
  return (
    <section className="relative isolate flex w-80 shrink-0 flex-col overflow-hidden rounded-2xl bg-background/70 px-3 pb-3">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-48"
        style={{ background: `radial-gradient(120% 100% at 30% 0%, color-mix(in oklab, ${b.color} 38%, transparent), transparent 70%)` }}
      />
      <header className="flex h-12 shrink-0 items-center gap-2.5 px-0.5">
        <span className="size-5 shrink-0 rounded-md" style={{ background: b.color }} />
        <h3 className="min-w-0 flex-1 truncate type-heading">{b.name}</h3>
        <ArrowUpRight strokeWidth={1.5} className="size-4 text-muted-foreground" />
      </header>

      <Caption right="Today">Since you looked</Caption>
      <div className="flex shrink-0 gap-2.5 rounded-lg bg-background p-3">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted">
          <WhyspaceIcon flat className="size-3.5" />
        </span>
        <p className="type-body">{b.since}</p>
      </div>

      {b.needs.length > 0 && (
        <>
          <Caption>Needs you</Caption>
          <div className="flex shrink-0 flex-col rounded-lg bg-background p-1">
            {b.needs.map((n) => (
              <div key={n.text} className="flex h-9 items-center gap-2.5 rounded-md px-2 type-body">
                <span className="flex size-5 shrink-0 items-center justify-center">{NEED_ICON[n.kind]}</span>
                <span className="min-w-0 flex-1 truncate">{n.text}</span>
                <span className="shrink-0 rounded-md bg-muted px-2 py-0.5 text-xs font-medium">{n.action}</span>
              </div>
            ))}
          </div>
        </>
      )}

      <Caption>Who&apos;s on what</Caption>
      <div className="-mx-3 flex shrink-0 gap-2 overflow-hidden px-3">
        {b.people.map((p) => (
          <div key={p.role + p.on} className="flex w-40 shrink-0 flex-col gap-1.5 rounded-lg bg-background p-2.5">
            <div className="flex items-center gap-2">
              <Face letter={p.role[0]} className="size-5 text-xs" />
              <span className="min-w-0 flex-1 truncate type-body font-medium">{p.role}</span>
              {p.now && <span className="size-1.5 animate-breathe rounded-full bg-foreground" />}
            </div>
            <p className="line-clamp-2 type-body">{p.on}</p>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ToolMark name={p.tool} className="size-3" />
              <span className="truncate">{p.tool}</span>
            </p>
          </div>
        ))}
      </div>

      <Caption>Today</Caption>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-background p-1">
        {b.today.map((e) => (
          <div key={e.at + e.text} className="flex h-9 shrink-0 items-center gap-2.5 rounded-md px-2 type-body">
            <span className="w-10 shrink-0 text-xs text-muted-foreground tabular-nums">{e.at}</span>
            <span className="flex size-4 shrink-0 items-center justify-center">
              <Mark kind={e.kind} />
            </span>
            <span className="min-w-0 flex-1 truncate">{e.text}</span>
            <Face letter={e.by} className="size-4 text-xs leading-none" />
          </div>
        ))}
      </div>
    </section>
  )
}

const NAV = [
  { icon: Sun, label: "Today" },
  { icon: MessageCircle, label: "Chats" },
]

export function BoardMock() {
  return (
    <div className="flex h-170 overflow-hidden rounded-2xl border bg-layer">
      <aside className="hidden w-56 shrink-0 flex-col gap-1 p-3 lg:flex">
        <div className="flex h-9 items-center justify-between px-2">
          <WhyspaceIcon flat className="size-5" />
          <Search strokeWidth={1.5} className="size-4 text-muted-foreground" />
        </div>
        {NAV.map(({ icon: Icon, label }) => (
          <div key={label} className="flex h-8 items-center gap-2.5 rounded-md px-2 type-body">
            <Icon strokeWidth={1.5} className="size-4 text-muted-foreground" />
            {label}
          </div>
        ))}
        <div className="flex h-8 items-center gap-2.5 rounded-md px-2 type-body">
          <span className="flex size-4 items-center justify-center rounded-full bg-muted">
            <WhyspaceIcon flat className="size-2.5" />
          </span>
          Your Bobbin
        </div>
        <p className="mt-4 px-2 pb-1 text-xs text-muted-foreground">Active</p>
        {BOARDS.map((b) => (
          <div key={b.name} className="flex h-8 items-center gap-2.5 rounded-md px-2 type-body">
            <span className="size-4 rounded-sm" style={{ background: b.color }} />
            <span className="flex-1">{b.name}</span>
            {b.people.some((p) => p.now) && <span className="size-1.5 animate-breathe rounded-full bg-foreground" />}
          </div>
        ))}
        <p className="mt-4 px-2 pb-1 text-xs text-muted-foreground">All projects</p>
        {["Research", "Design system"].map((n) => (
          <div key={n} className="flex h-8 items-center gap-2.5 rounded-md px-2 type-body text-muted-foreground">
            <Hash strokeWidth={1.5} className="size-4" />
            {n}
          </div>
        ))}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col py-3 pr-0 pl-3 lg:pl-0">
        <p className="flex h-9 shrink-0 items-center px-1 type-body text-muted-foreground">Active</p>
        <div className="flex min-h-0 flex-1 gap-3 overflow-x-auto pr-3">
          {BOARDS.map((b) => (
            <Card key={b.name} b={b} />
          ))}
        </div>
      </div>
    </div>
  )
}
