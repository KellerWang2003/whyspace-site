import Link from "next/link"
import {
  ArrowRight,
  FileText,
  History,
  Lock,
  MessageSquareText,
  PanelTop,
  TriangleAlert,
} from "lucide-react"
import {
  ClosingBand,
  CtaButtons,
  FaqList,
  PageShell,
  Quote,
  Section,
  SectionTitle,
  Visual,
} from "@/components/mid"
import { HOME_FAQ } from "@/lib/site"

const POINTS = [
  {
    id: "source-of-truth",
    title: "One source of truth for every teammate and agent.",
    line: "Decisions you make in chats with AI and with teammates are saved as you go. Every agent reads them before it starts.",
    beats: ["Saved as you chat", "Read by every agent", "Stops before a clash"],
    visual:
      "Three agents' chat windows around one decision card, joined by a painted thread. The third one stops on a clash.",
    href: "/decisions",
    more: "See how decisions work",
  },
  {
    id: "bobbin",
    title: "Your Bobbin answers for you, even while you sleep.",
    line: "Teammates ask your Bobbin instead of waiting for you. It answers from your decisions, drafts your reply, or passes the question to you.",
    beats: ["Across time zones", "Only from your decisions", "Fewer pings and meetings"],
    visual:
      "A split screen. Your side is a night wash at 2 AM. Trevor's side is 10 AM, and your Bobbin answers his message from your decision.",
    href: "/bobbin",
    more: "Meet your Bobbin",
  },
  {
    id: "projects",
    title: "See every project at a glance.",
    line: "Today gathers what needs you from every project. Each project keeps a short doc on where it stands and tells you what changed since you were last there.",
    beats: ["What needs you", "Where it stands", "What changed"],
    visual: "Today, with Needs you rows tagged by project color, and one row opening into its project.",
    href: "/projects",
    more: "See projects",
  },
]

const CARDS = [
  { icon: TriangleAlert, title: "Clashes", line: "Your AI stops before it goes against what your team decided.", href: "/decisions" },
  { icon: FileText, title: "Context docs", line: "Every project and thread keeps a short doc on where it stands.", href: "/projects" },
  { icon: MessageSquareText, title: "Log from chats", line: "Mention @Bobbin and the decision is logged in your name.", href: "/bobbin" },
  { icon: History, title: "Every version kept", line: "See who changed a decision, with which AI tool, and bring any version back.", href: "/decisions" },
  { icon: Lock, title: "Guests see their project", line: "People invited to one project see only that project.", href: "/security" },
  { icon: PanelTop, title: "Desktop overlay", line: "Whyspace floats over your other apps, one shortcut away.", href: "/download" },
]

const STEPS = [
  { title: "Join your team", line: "Accept your invite and sign in." },
  { title: "Connect your AI tool", line: "Paste one address into your AI tool's connectors." },
  { title: "Chat as usual", line: "Your decisions are saved as you go." },
]

const TRUST = [
  "Your Bobbin answers only from what you decided.",
  "Every change is kept, with who made it.",
  "People see only the projects they're in.",
]

export default function Home() {
  return (
    <PageShell>
      <Section className="pt-20 pb-12 text-center sm:pt-28">
        <h1 className="mx-auto max-w-4xl type-display text-balance sm:type-hero">
          Your team&apos;s decisions, available to every agent.
        </h1>
        <p className="mx-auto mt-6 max-w-xl type-prose text-balance text-muted-foreground">
          Whyspace turns everyday chats with AI into one source of truth for your team.
        </p>
        <CtaButtons center className="mt-10" />
        <Visual
          className="mt-16"
          label="Product loop: one AI chat where a decision gets saved, and a slip flies into a Whyspace decision row."
        />
      </Section>

      <section className="border-y">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 py-10">
          <p className="type-body text-muted-foreground">Works with the AI tools your team already uses.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex h-10 w-28 items-center justify-center rounded-md bg-muted type-body text-muted-foreground">
                AI tool
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section className="grid items-center gap-12 lg:grid-cols-2">
        <SectionTitle
          title="Every chat with AI starts from zero."
          line="Your team explains the same decisions again and again, to each other and to every agent."
        />
        <Visual label="The same question asked in four chat windows, each answered a little differently." />
      </Section>

      {POINTS.map((p, i) => (
        <div key={p.id}>
          <Section id={p.id} tone={i % 2 === 0 ? "layer" : "paper"} className="grid items-center gap-12 lg:grid-cols-2">
            <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
              <SectionTitle title={p.title} line={p.line} />
              <ul className="mt-8 space-y-3">
                {p.beats.map((b) => (
                  <li key={b} className="flex items-center gap-3 type-prose">
                    <span className="size-1.5 rounded-full bg-foreground" />
                    {b}
                  </li>
                ))}
              </ul>
              <Link href={p.href} className="mt-8 inline-flex items-center gap-1.5 type-body font-medium hover:underline">
                {p.more}
                <ArrowRight strokeWidth={1.5} className="size-4" />
              </Link>
            </div>
            <Visual label={p.visual} />
          </Section>
          {i < 2 && (
            <Section className="py-16 sm:py-20">
              <Quote />
            </Section>
          )}
        </div>
      ))}

      <Section id="features" tone="layer">
        <SectionTitle title="Everything else your team needs." center />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((c) => (
            <Link key={c.title} href={c.href} className="group rounded-xl border bg-background p-5 transition-colors hover:bg-muted">
              <div className="flex aspect-video items-center justify-center rounded-lg bg-muted group-hover:bg-background">
                <c.icon strokeWidth={1.5} className="size-6 text-muted-foreground" />
              </div>
              <p className="mt-5 type-prose font-medium">{c.title}</p>
              <p className="mt-1 type-body text-muted-foreground">{c.line}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section id="how-it-works">
        <SectionTitle title="Set up in a minute." center />
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-xl border p-6">
              <span className="flex size-8 items-center justify-center rounded-full bg-muted type-body font-medium">{i + 1}</span>
              <p className="mt-5 type-prose font-medium">{s.title}</p>
              <p className="mt-1 type-body text-muted-foreground">{s.line}</p>
              <Visual className="mt-5 aspect-4/3 p-4" label="Screen for this step" />
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="layer" className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionTitle title="Your decisions stay yours." />
          <ul className="mt-8 space-y-4">
            {TRUST.map((t) => (
              <li key={t} className="flex items-start gap-3 type-prose">
                <Lock strokeWidth={1.5} className="mt-1 size-4 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
          <Link href="/security" className="mt-8 inline-flex items-center gap-1.5 type-body font-medium hover:underline">
            Read about security
            <ArrowRight strokeWidth={1.5} className="size-4" />
          </Link>
        </div>
        <Visual label="A decision's history with names and AI tool logos, and one older version being brought back." />
      </Section>

      <Section id="pricing" className="text-center">
        <SectionTitle title="Free while we're in the pilot." center />
        <Link href="/pricing" className="mt-6 inline-flex items-center gap-1.5 type-body font-medium hover:underline">
          See pricing
          <ArrowRight strokeWidth={1.5} className="size-4" />
        </Link>
      </Section>

      <Section id="faq" tone="layer" className="grid gap-12 lg:grid-cols-3">
        <div>
          <SectionTitle title="Questions" />
          <Link href="/faq" className="mt-6 inline-flex items-center gap-1.5 type-body font-medium hover:underline">
            All questions
            <ArrowRight strokeWidth={1.5} className="size-4" />
          </Link>
        </div>
        <div className="lg:col-span-2">
          <FaqList items={HOME_FAQ} />
        </div>
      </Section>

      <ClosingBand title="Bring your team's decisions into every chat." />
    </PageShell>
  )
}
