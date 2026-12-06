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
import { ClosingBand, CtaButtons, FaqList, PageShell, Section, Visual } from "@/components/mid"
import { HOME_FAQ } from "@/lib/site"

// Mid-fidelity homepage. The three selling points each get their own layout (a hub, a day and night
// split, a strip of projects), then a bento grid of everything else, then proof, pricing and questions.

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
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 pt-20 sm:pt-28 lg:grid-cols-5 lg:items-end">
        <div className="lg:col-span-3">
          <h1 className="type-display text-balance sm:type-hero">Your team&apos;s decisions, available to every agent.</h1>
          <CtaButtons className="mt-10" />
        </div>
        <p className="type-prose text-balance text-muted-foreground lg:col-span-2 lg:pb-2">
          Whyspace turns everyday chats with AI into one source of truth for your team.
        </p>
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
          label="Another agent: &quot;Your team decided blue, so I'll use it.&quot;"
        />
      </div>
    </section>
  )
}

function WorksWith() {
  return (
    <section className="border-y">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 py-10 md:flex-row md:justify-between">
        <p className="type-body text-muted-foreground">Works with the AI tools your team already uses.</p>
        <div className="flex flex-wrap justify-center gap-3">
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} className="h-9 w-24 rounded-md bg-muted" />
          ))}
        </div>
      </div>
    </section>
  )
}

// Point 1: one decision in the middle, every teammate and agent around it.
function SourceOfTruth() {
  const around = ["Your AI chat", "Designer's AI chat", "Coding agent", "Your PM", "Your Bobbin", "Marketer's AI chat"]
  return (
    <Section id="source-of-truth" tone="layer" className="text-center">
      <h2 className="mx-auto max-w-3xl type-display text-balance">One source of truth for every teammate and agent.</h2>
      <p className="mx-auto mt-4 max-w-xl type-prose text-balance text-muted-foreground">
        Nobody explains the same decision twice, to a teammate or to an agent.
      </p>
      <div className="relative mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
        {around.slice(0, 3).map((a) => (
          <Box key={a} label={a} className="h-24" />
        ))}
        <div className="col-span-2 flex flex-col items-center gap-3 rounded-xl border-2 border-foreground bg-background p-6 sm:col-span-3">
          <span className="type-body text-muted-foreground">● Decided by your PM</span>
          <p className="type-title">Launch the beta on March 3.</p>
          <span className="type-body text-muted-foreground">Saved from an AI chat · read by 5 agents</span>
        </div>
        {around.slice(3).map((a) => (
          <Box key={a} label={a} className="h-24" />
        ))}
      </div>
      <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-x-8 gap-y-3">
        {["Saved as you chat", "Read by every agent", "Stops before a clash"].map((b) => (
          <span key={b} className="flex items-center gap-2 type-prose">
            <Check strokeWidth={1.5} className="size-4" />
            {b}
          </span>
        ))}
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
  const projects = ["Mobile app", "Website", "Onboarding", "Launch"]
  return (
    <Section id="projects" tone="layer" className="overflow-hidden">
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="type-display text-balance">See every project at a glance.</h2>
          <p className="mt-4 type-prose text-balance text-muted-foreground">
            Today gathers what needs you from every project, and each project tells you where it stands.
          </p>
          <div className="mt-8 rounded-xl border bg-background p-4">
            <p className="type-body font-medium">Needs you</p>
            <ul className="mt-3 space-y-2">
              {projects.slice(0, 3).map((p) => (
                <li key={p} className="flex items-center gap-3 rounded-md bg-muted px-3 py-2 type-body">
                  <span className="size-2 rounded-full bg-foreground" />
                  <span className="text-muted-foreground">{p}</span>
                  <span className="ml-auto h-2 w-24 rounded-full bg-border" />
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8">
            <MoreLink href="/projects">See projects</MoreLink>
          </div>
        </div>
        <div className="flex gap-4 lg:col-span-3 lg:-mr-48">
          {projects.map((p, i) => (
            <div key={p} className={cn("flex w-64 shrink-0 flex-col rounded-xl border bg-background p-4", i % 2 === 1 && "mt-10")}>
              <div className="aspect-4/3 rounded-lg bg-muted" />
              <p className="mt-4 type-prose font-medium">{p}</p>
              <p className="mt-1 type-body text-muted-foreground">Two sentences on what changed since you were last here.</p>
              <div className="mt-4 flex -space-x-2">
                {Array.from({ length: 3 }, (_, j) => (
                  <span key={j} className="size-7 rounded-full border-2 border-background bg-border" />
                ))}
              </div>
            </div>
          ))}
        </div>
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

function Steps() {
  const steps = [
    ["Download Whyspace", "For Mac, Windows or the web."],
    ["Connect your AI tool", "Paste one address into its connectors."],
    ["Chat as usual", "Your decisions are saved as you go."],
  ]
  return (
    <Section id="how-it-works" className="py-16 sm:py-16">
      <ol className="grid gap-8 md:grid-cols-3">
        {steps.map(([t, l], i) => (
          <li key={t} className="flex gap-4">
            <span className="type-display text-muted-foreground">{i + 1}</span>
            <div className="pt-2">
              <p className="type-prose font-medium">{t}</p>
              <p className="mt-1 type-body text-muted-foreground">{l}</p>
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

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <WorksWith />
      <SourceOfTruth />
      <Bobbin />
      <Projects />
      <Bento />
      <Steps />
      <Testimonials />
      <Section id="pricing" className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="type-display">Start free.</h2>
          <p className="mt-2 type-prose text-muted-foreground">Move to a paid plan when your team grows.</p>
        </div>
        <MoreLink href="/pricing">See pricing</MoreLink>
      </Section>
      <Section id="faq" tone="layer" className="grid gap-12 lg:grid-cols-3">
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
      <ClosingBand title="Bring your team's decisions into every chat." />
    </PageShell>
  )
}
