import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  Check,
  FileText,
  History,
  Lock,
  MessageSquareText,
  Moon,
  PanelTop,
  Sun,
  TriangleAlert,
} from "lucide-react"
import { cn } from "cn"
import { CtaButtons, FaqList, PageShell, Section, Visual } from "@/components/mid"
import { HOME_FAQ } from "@/lib/site"
import { SourceOfTruthHub } from "@/components/source-of-truth"
import { TOOL_MARKS } from "@/lib/tool-marks"
import { BoardMock } from "@/components/board-mock"
import { ToolMark } from "@/components/tool-mark"

// The mid-fidelity homepage, kept at /home-midfi since the high-fidelity story took over the front door
// (app/page.tsx). The three selling points each get their own layout (a hub, a day and night split, a strip
// of projects), then a bento grid of everything else, then proof, pricing and questions.

function Box({ label, className }: { label?: string; className?: string }) {
  return (
    <div className={cn("flex items-center justify-center rounded-lg border bg-background p-3 text-center", className)}>
      {label && <span className="type-body text-muted-foreground">{label}</span>}
    </div>
  )
}

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1.5 type-body font-medium hover:underline">
      {children}
      <ArrowRight strokeWidth={1.5} className="size-4" />
    </Link>
  )
}

function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-6 pt-20 text-center sm:pt-28">
        <h1 className="type-display text-balance sm:type-hero">Your team&apos;s decisions, available to every agent.</h1>
        <p className="mt-6 max-w-lg type-prose text-balance text-muted-foreground">
          Whyspace turns everyday chats with AI into one source of truth for your team.
        </p>
        <CtaButtons center className="mt-10" />
      </div>
      {/* A collage: the app in the middle, agents' chats overlapping its edges. */}
      <div className="relative mx-auto mt-16 w-full max-w-6xl px-6 pb-24">
        <div className="rounded-xl border bg-layer p-3">
          <div className="flex gap-1.5 px-1 pb-3">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
          </div>
          <div className="grid aspect-video grid-cols-5 gap-3">
            <Box className="col-span-1" label="Nav" />
            <Box className="col-span-3" label="Decisions, with a new one sliding in" />
            <Box className="col-span-1" label="Context doc" />
          </div>
        </div>
        <Box
          className="absolute top-10 -left-2 hidden w-64 flex-col items-start gap-2 p-4 text-left md:flex lg:-left-10"
          label="AI chat: &quot;Let's launch the beta on March 3.&quot; Saved to Whyspace."
        />
        <Box
          className="absolute -right-2 bottom-8 hidden w-64 flex-col items-start gap-2 p-4 text-left md:flex lg:-right-10"
          label="Another agent: &quot;The beta launches March 3, so I'll plan for it.&quot;"
        />
      </div>
    </section>
  )
}

function WorksWith() {
  // Two copies side by side, so moving the row by half loops without a seam.
  const marks = [...TOOL_MARKS, ...TOOL_MARKS]
  return (
    <section className="border-y py-10">
      <p className="text-center type-body text-muted-foreground">Works with the AI tools your team already uses.</p>
      <div className="mx-auto mt-8 max-w-6xl overflow-hidden edge-fade">
        <ul className="flex w-max animate-marquee items-center">
          {marks.map((m, i) => (
            <li key={i} aria-hidden={i >= TOOL_MARKS.length} className="flex items-center gap-3 px-8">
              <ToolMark name={m.name} className="size-7" />
              <span className="type-prose font-medium whitespace-nowrap">{m.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// Point 1: Whyspace in the middle; tools feed decisions in, teammates and tools draw from them.
const TRUTH_POINTS = [
  ["Saved as you chat", "Decisions are logged from the chats your team already has, with the why."],
  ["Read by every agent", "Every AI tool on your team works from the same decisions."],
  ["Asks before it goes against one", "An agent about to go against a decision stops and asks first."],
]

function SourceOfTruth() {
  return (
    <Section id="source-of-truth">
      <h2 className="max-w-3xl type-display text-balance">One source of truth for every teammate and agent.</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {TRUTH_POINTS.map(([t, l]) => (
          <div key={t}>
            <p className="type-prose font-medium">{t}</p>
            <p className="mt-2 type-body text-muted-foreground">{l}</p>
          </div>
        ))}
      </div>
      <div className="mt-14">
        <SourceOfTruthHub />
      </div>
      <div className="mt-10">
        <MoreLink href="/decisions">See how decisions work</MoreLink>
      </div>
    </Section>
  )
}

// Point 2: night on your side, day on your teammate's, your Bobbin answering across the line.
function Bobbin() {
  return (
    <section id="bobbin" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-6xl px-6 pt-20 sm:pt-24">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="type-display text-balance">Your Bobbin answers for you, even while you sleep.</h2>
          <p className="type-prose text-balance text-muted-foreground">
            Teammates ask your Bobbin instead of waiting for you. It answers from your decisions, drafts your reply,
            or passes the question to you.
          </p>
        </div>
      </div>
      <div className="mx-auto mt-12 grid w-full max-w-6xl gap-0 px-6 md:grid-cols-2">
        <div className="flex min-h-96 flex-col gap-4 rounded-t-xl bg-foreground p-8 text-background md:rounded-l-xl md:rounded-tr-none">
          <span className="flex items-center gap-2 type-body">
            <Moon strokeWidth={1.5} className="size-4" />
            2:14 AM where you are
          </span>
          <p className="type-title">You&apos;re asleep.</p>
          <div className="mt-auto rounded-lg border border-background/20 p-4 type-body">
            Your Bobbin: &quot;Yes, March 3. That was decided last week, once the payment bug was fixed.&quot;
          </div>
        </div>
        <div className="flex min-h-96 flex-col gap-4 rounded-b-xl border bg-background p-8 md:rounded-r-xl md:rounded-bl-none">
          <span className="flex items-center gap-2 type-body text-muted-foreground">
            <Sun strokeWidth={1.5} className="size-4" />
            10:14 AM in London
          </span>
          <p className="type-title">Your teammate is working.</p>
          <div className="mt-auto rounded-lg bg-muted p-4 type-body">Teammate: &quot;Is the beta still launching on March 3?&quot;</div>
        </div>
      </div>
      <div className="mx-auto grid w-full max-w-6xl gap-4 px-6 py-12 sm:grid-cols-3">
        {[
          ["Across time zones", "Work keeps moving while you're offline."],
          ["Only from your decisions", "Anything else goes to you."],
          ["Fewer pings and meetings", "Less time spent explaining and aligning."],
        ].map(([t, l]) => (
          <div key={t} className="border-t pt-4">
            <p className="type-prose font-medium">{t}</p>
            <p className="mt-1 type-body text-muted-foreground">{l}</p>
          </div>
        ))}
      </div>
      <div className="mx-auto w-full max-w-6xl px-6 pb-20 sm:pb-24">
        <MoreLink href="/bobbin">Meet your Bobbin</MoreLink>
      </div>
    </section>
  )
}

// Point 3: Today on the left, a strip of project cards running off the right edge.
function Projects() {
  return (
    <Section id="projects" tone="layer">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
        <h2 className="type-display text-balance">See every project at a glance.</h2>
        <p className="type-prose text-balance text-muted-foreground">
          What changed today, what needs you and who is on what, for every project you&apos;re working on.
        </p>
      </div>
      <div className="mt-12">
        <BoardMock />
      </div>
      <div className="mt-8">
        <MoreLink href="/projects">See projects</MoreLink>
      </div>
    </Section>
  )
}

// Everything else, as a bento grid like Supabase's: one big card, the rest in mixed sizes.
function Bento() {
  return (
    <Section id="features">
      <h2 className="max-w-2xl type-display text-balance">Everything else your team needs.</h2>
      <div className="mt-12 grid auto-rows-fr gap-4 md:grid-cols-4">
        <BentoCard
          className="md:col-span-2 md:row-span-2"
          icon={TriangleAlert}
          title="Clashes"
          line="Your AI stops before it goes against what your team decided."
          checks={["Checked against every decision", "Use theirs, keep mine or ask why", "Wrong alarms never come back"]}
          visual="An AI chat stopping on a clash, with three choices"
          href="/decisions"
        />
        <BentoCard className="md:col-span-2" icon={FileText} title="Context docs" line="Every project and thread keeps a short doc on where it stands." href="/projects" />
        <BentoCard icon={MessageSquareText} title="Log from chats" line="Mention @Bobbin and it's logged." href="/bobbin" />
        <BentoCard icon={History} title="Every version kept" line="Bring any version back." href="/decisions" />
        <BentoCard icon={Lock} title="Guests see their project" line="And only that project." href="/security" />
        <BentoCard
          className="md:col-span-3"
          icon={PanelTop}
          title="Desktop overlay"
          line="Whyspace floats over your other apps, one shortcut away."
          visual="The overlay pill on the edge of a screen, opening into its panel"
          href="/download"
        />
      </div>
    </Section>
  )
}

function BentoCard({
  icon: Icon,
  title,
  line,
  checks,
  visual,
  href,
  className,
}: {
  icon: React.ComponentType<{ strokeWidth?: number; className?: string }>
  title: string
  line: string
  checks?: string[]
  visual?: string
  href: string
  className?: string
}) {
  return (
    <Link href={href} className={cn("group flex flex-col gap-4 rounded-xl border bg-layer p-6 transition-colors hover:bg-muted", className)}>
      <span className="flex items-center gap-2 type-prose font-medium">
        <Icon strokeWidth={1.5} className="size-4" />
        {title}
      </span>
      <p className="max-w-sm type-body text-muted-foreground">{line}</p>
      {visual && <Visual className="mt-auto aspect-auto min-h-40 flex-1 bg-background" label={visual} />}
      {checks && (
        <ul className="space-y-1.5">
          {checks.map((c) => (
            <li key={c} className="flex items-center gap-2 type-body">
              <Check strokeWidth={1.5} className="size-3.5" />
              {c}
            </li>
          ))}
        </ul>
      )}
    </Link>
  )
}

// The close: a line that sells the download, the buttons, then the three steps as a quiet row under them.
const STEPS = [
  ["Download Whyspace", "For Mac, Windows or the web."],
  ["Connect your AI tool", "Paste one address into its connectors."],
  ["Chat as usual", "Your decisions are saved as you go."],
]

function Closing() {
  return (
    <Section id="get-started" tone="layer" className="text-center">
      <h2 className="mx-auto max-w-2xl type-display text-balance">Bring your team&apos;s decisions into every chat.</h2>
      <CtaButtons center className="mt-8" />
      <ol className="mx-auto mt-16 grid max-w-4xl gap-8 border-t pt-10 text-left md:grid-cols-3">
        {STEPS.map(([t, l], i) => (
          <li key={t} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full border type-body text-muted-foreground">
              {i + 1}
            </span>
            <div>
              <p className="type-body font-medium">{t}</p>
              <p className="mt-0.5 type-body text-muted-foreground">{l}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Testimonials() {
  return (
    <Section tone="layer">
      <h2 className="type-display">Teams who stopped re-explaining.</h2>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <figure key={i} className="flex flex-col rounded-xl border bg-background p-6">
            <blockquote className="type-prose text-muted-foreground">A real quote from a team using Whyspace goes here.</blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <span className="size-9 rounded-full bg-muted" />
              <span className="type-body text-muted-foreground">Name, role, team</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}

export const metadata: Metadata = { title: "Whyspace · mid-fidelity homepage", robots: { index: false } }

export default function MidHome() {
  return (
    <PageShell>
      <Hero />
      <WorksWith />
      <SourceOfTruth />
      <Bobbin />
      <Projects />
      <Bento />
      <Testimonials />
      <Section id="faq" className="grid gap-12 lg:grid-cols-3">
        <div>
          <h2 className="type-display">Questions</h2>
          <div className="mt-6">
            <MoreLink href="/faq">All questions</MoreLink>
          </div>
        </div>
        <div className="lg:col-span-2">
          <FaqList items={HOME_FAQ} />
        </div>
      </Section>
      <Closing />
    </PageShell>
  )
}
