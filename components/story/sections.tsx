import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { Wash } from "@/components/brand/paint"
import { Reveal } from "@/components/reveal"
import { AppShot, NEAR, SHOT_H, SHOT_W } from "@/components/story/app-shot"
import { Fit } from "@/components/story/fit"
import { PAGE, WASH_SOFT_TOP } from "@/components/story/layout"
import { Cta } from "@/components/story/cta"
import { PaintedIcon, type Art } from "@/components/story/painted-icon"
import { Watercolor } from "@/components/story/watercolor"

// Your view across projects: the app's Projects overview, as a real screenshot. It's about you keeping up while
// many agents work, not about managing projects.
export function ProjectsStory() {
  return (
    <section className="relative isolate overflow-hidden py-section">
      <Wash color="apricot" corner="top-right" seed={6} className={WASH_SOFT_TOP} />
      <h2 className="mx-auto max-w-3xl px-6 text-center type-display-xl text-balance">Keep up with every project, and every agent.</h2>
      <Reveal className={cn(PAGE, "mt-16")}>
        <Fit width={SHOT_W} height={SHOT_H} near={NEAR.board}>
          <AppShot shot="board" alt="Whyspace: the Projects overview, with what changed today in each project" />
        </Fit>
      </Reveal>
    </section>
  )
}

const FEATURES: { art: Art; title: string; line: string; href: string }[] = [
  { art: "clash", title: "Clashes", line: "Your AI stops before it goes against what your team decided.", href: "/decisions" },
  { art: "docs", title: "Context docs", line: "Every project and thread keeps a short doc on where it stands.", href: "/projects" },
  { art: "who", title: "Who's on what", line: "See what each teammate and their agents are working on.", href: "/projects" },
  { art: "versions", title: "Every version kept", line: "See who changed what, and bring any version back.", href: "/decisions" },
  { art: "chat", title: "Team chat", line: "Talk it through right beside the decisions.", href: "/decisions" },
  { art: "repo", title: "GitHub", line: "Pull requests and branches sit beside the decisions behind them.", href: "/projects" },
]

// The rest of what a team gets, as quiet cards that each carry one small painting. It closes the team's part of
// the page, so what's only for you (Bobbin, the overlay) isn't here.
export function FeaturesStory() {
  return (
    <section className="bg-layer py-section">
      <div className={PAGE}>
        <h2 className="max-w-2xl type-display-xl text-balance">Everything else your team needs.</h2>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} order={i % 3}>
              <Link
                href={f.href}
                className="group flex h-full flex-col rounded-card bg-paper p-7 transition-transform duration-300 ease-settle hover:-translate-y-1 motion-reduce:hover:translate-y-0"
              >
                <p className="type-title">{f.title}</p>
                <PaintedIcon
                  art={f.art}
                  className="mx-auto my-8 transition-transform duration-500 ease-settle group-hover:scale-110 group-hover:-rotate-3 motion-reduce:group-hover:transform-none"
                />
                <p className="type-subhead font-normal text-muted-foreground">{f.line}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 type-body font-medium">
                  Learn more
                  <ArrowRight strokeWidth={1.5} className="size-4 transition-transform duration-200 ease-settle group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// The close, as one card that pulls the eye (Keller, Dec 6): the valley the page opened on, seen from further
// back, with the line and the download. No bow above it and no steps under it, and the line at the section titles'
// size (Keller, Dec 7). Other pages end on the same card, with their own line, and their own button when the
// download isn't what comes next (`children`).
export function ClosingStory({ title = "Bring your team’s decisions into every chat.", children }: { title?: string; children?: React.ReactNode }) {
  return (
    <section className="pb-section">
      <div className={PAGE}>
        <div className="relative isolate overflow-hidden rounded-card px-6 pt-20 pb-40 text-center sm:pt-28 sm:pb-48">
          <Watercolor low seed={7} className="-z-10" />
          <h2 className="mx-auto max-w-3xl type-display-xl text-balance">{title}</h2>
          {children ?? <Cta onPaint className="mt-10" />}
        </div>
      </div>
    </section>
  )
}
