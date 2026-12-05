import Link from "next/link"
import { ArrowRight, Bot, Code, Moon, Sun, User } from "lucide-react"
import { cn } from "cn"
import { Knot, PIGMENT, Threads, type Pt, type ThreadSpec } from "@/components/brand/threads"
import { ClosingBand, CtaButtons, FaqList, PageShell, Section } from "@/components/mid"
import { HOME_FAQ } from "@/lib/site"

// Mid-fidelity homepage. Headlines only; the painted threads from the brand kit carry each point.
// Every visual is an SVG of threads (viewBox units) with crisp HTML placed on top in percentages.

const P = PIGMENT
const pct = (v: number, of: number) => `${(v / of) * 100}%`

function At({ x, y, w, h, className, children }: { x: number; y: number; w: number; h: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("absolute -translate-x-1/2 -translate-y-1/2", className)} style={{ left: pct(x, w), top: pct(y, h) }}>
      {children}
    </div>
  )
}

function DecisionCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-xl border bg-background px-5 py-4 text-left", className)}>
      <p className="type-body text-muted-foreground">● Decided</p>
      <p className="mt-1 type-prose font-medium whitespace-nowrap">Use blue for the end card.</p>
    </div>
  )
}

function Node({ icon: Icon, label, tone = "paper" }: { icon: typeof User; label: string; tone?: "paper" | "dark" }) {
  return (
    <span
      className={cn(
        "flex size-12 items-center justify-center rounded-full border",
        tone === "paper" ? "bg-background" : "border-background/30 bg-foreground text-background",
      )}
    >
      <Icon strokeWidth={1.5} className="size-5" />
      <span className="sr-only">{label}</span>
    </span>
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

/* Every visual comes in two drawings: a wide one from lg up, and a narrow one below it, so the
   HTML on top keeps its real size instead of shrinking with the threads. */
const WIDE = "hidden lg:block"
const NARROW = "mx-auto max-w-md lg:hidden"

function AppWindow({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const rows = [
    { t: "Use blue for the end card.", open: false, fresh: true },
    { t: "Ship onboarding before the launch site.", open: false },
    { t: "Should the end card say Download?", open: true },
    { t: "Keep the cat photos in the app icon.", open: false },
  ]
  return (
    <div className={cn("absolute flex flex-col rounded-xl border bg-layer p-2", className)} style={style}>
      <div className="flex gap-1.5 p-1">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-border" />
        ))}
      </div>
      <ul className="mt-1 flex-1 divide-y overflow-hidden rounded-lg bg-background px-4 type-body">
        {rows.map((d) => (
          <li key={d.t} className={cn("flex items-baseline gap-2 py-3", !d.fresh && "text-muted-foreground")}>
            <span aria-hidden>{d.open ? "○" : "●"}</span>
            <span className="truncate">{d.t}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* Hero: four threads, one from each tool, meet at a decision and run on together into the app. */
const HERO_STARTS = [
  { color: P.apricot, icon: Bot, label: "AI chat" },
  { color: P.sky, icon: Code, label: "Coding agent" },
  { color: P.rose, icon: User, label: "Teammate" },
  { color: P.leaf, icon: Bot, label: "Another AI chat" },
]

function HeroWide() {
  const W = 1600,
    H = 760,
    knot: Pt = [640, 380],
    ys = [110, 290, 480, 660]
  const threads: ThreadSpec[] = HERO_STARTS.map((s, i) => {
    const off = (i - 1.5) * 15,
      y = ys[i]
    return {
      color: s.color,
      pts: [
        [70, y],
        [220, y + (i % 2 ? 50 : -40)],
        [420, (y + knot[1]) / 2 + (i % 2 ? -30 : 30)],
        [knot[0] - 40, knot[1] + off],
        [knot[0] + 260, knot[1] + off + 20],
        [1060, knot[1] + off],
      ],
    }
  })
  return (
    <div className={cn("relative aspect-video", WIDE)}>
      <Threads id="hero" w={W} h={H} threads={threads} className="absolute inset-0 size-full" />
      {HERO_STARTS.map((s, i) => (
        <At key={s.label} x={70} y={ys[i]} w={W} h={H}>
          <Node icon={s.icon} label={s.label} />
        </At>
      ))}
      <At x={knot[0]} y={knot[1]} w={W} h={H}>
        <DecisionCard />
      </At>
      <AppWindow style={{ left: pct(1060, W), top: pct(110, H), width: pct(540, W), height: pct(540, H) }} />
    </div>
  )
}

function HeroNarrow() {
  const W = 400,
    H = 700,
    knot: Pt = [200, 290],
    xs = [50, 150, 250, 350]
  const threads: ThreadSpec[] = HERO_STARTS.map((s, i) => {
    const off = (i - 1.5) * 10,
      x = xs[i]
    return {
      color: s.color,
      width: 12,
      pts: [
        [x, 36],
        [x + (i % 2 ? 24 : -24), 110],
        [knot[0] + off * 2, 210],
        [knot[0] + off, knot[1]],
        [knot[0] + off + 14, 390],
        [knot[0] + off, 470],
      ],
    }
  })
  return (
    <div className={cn("relative", NARROW)} style={{ aspectRatio: "400 / 700" }}>
      <Threads id="hero-n" w={W} h={H} threads={threads} className="absolute inset-0 size-full" />
      {HERO_STARTS.map((s, i) => (
        <At key={s.label} x={xs[i]} y={36} w={W} h={H}>
          <Node icon={s.icon} label={s.label} />
        </At>
      ))}
      <At x={knot[0]} y={knot[1]} w={W} h={H}>
        <DecisionCard />
      </At>
      <AppWindow style={{ left: 0, right: 0, top: pct(450, H), bottom: 0 }} />
    </div>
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
      <div className="mx-auto w-full max-w-6xl px-6 pt-12 pb-20">
        <HeroWide />
        <HeroNarrow />
      </div>
    </section>
  )
}

function WorksWith() {
  return (
    <section className="border-y">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 py-8 md:flex-row md:justify-between">
        <p className="type-body text-muted-foreground">Works with the AI tools your team already uses.</p>
        <div className="flex flex-wrap justify-center gap-3">
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} className="h-8 w-20 rounded-md bg-muted" />
          ))}
        </div>
      </div>
    </section>
  )
}

/* Point 1: every teammate and agent holds a thread that runs to the same decision. */
const TRUTH_NODES = [
  { color: P.apricot, icon: Bot, label: "Your AI chat" },
  { color: P.sky, icon: User, label: "Trevor" },
  { color: P.rose, icon: Code, label: "Coding agent" },
  { color: P.lavender, icon: User, label: "Kelly" },
  { color: P.leaf, icon: Bot, label: "Your Bobbin" },
  { color: P.apricot, icon: Bot, label: "Trevor's AI chat" },
]

function TruthArt({
  id,
  W,
  H,
  c,
  at,
  reach,
  bend,
  width,
  className,
  big,
}: {
  id: string
  W: number
  H: number
  c: Pt
  at: Pt[]
  reach: Pt
  bend: number
  width?: number
  className: string
  big?: boolean
}) {
  const threads: ThreadSpec[] = TRUTH_NODES.map((n, i) => {
    const [x, y] = at[i]
    const end: Pt = [c[0] + Math.sign(x - c[0]) * reach[0], c[1] + Math.sign(y - c[1]) * reach[1]]
    const b = i % 2 ? bend : -bend
    return {
      color: n.color,
      width,
      pts: [
        [x, y],
        [(x * 2 + end[0]) / 3 + b, (y * 2 + end[1]) / 3 - b / 2],
        [(x + end[0] * 2) / 3 - b / 2, (y + end[1] * 2) / 3 + b / 3],
        end,
      ],
    }
  })
  return (
    <div className={cn("relative", className)} style={{ aspectRatio: `${W} / ${H}` }}>
      <Threads id={id} w={W} h={H} threads={threads} className="absolute inset-0 size-full" />
      {TRUTH_NODES.map((n, i) => (
        <At key={n.label} x={at[i][0]} y={at[i][1]} w={W} h={H}>
          <Node icon={n.icon} label={n.label} />
        </At>
      ))}
      <At x={c[0]} y={c[1]} w={W} h={H}>
        <DecisionCard className={cn("border-foreground", big && "px-7 py-6")} />
      </At>
    </div>
  )
}

function SourceOfTruth() {
  return (
    <Section id="source-of-truth" tone="layer">
      <h2 className="mx-auto max-w-3xl text-center type-display text-balance">One source of truth for every teammate and agent.</h2>
      <TruthArt
        id="truth"
        W={1600}
        H={900}
        c={[800, 450]}
        at={[
          [170, 150],
          [800, 70],
          [1440, 170],
          [190, 760],
          [820, 840],
          [1420, 730],
        ]}
        reach={[150, 30]}
        bend={90}
        big
        className={cn("mt-12", WIDE)}
      />
      <TruthArt
        id="truth-n"
        W={400}
        H={560}
        c={[200, 280]}
        at={[
          [40, 60],
          [200, 30],
          [360, 70],
          [40, 490],
          [200, 530],
          [360, 480],
        ]}
        reach={[90, 40]}
        bend={30}
        width={12}
        className={cn("mt-10", NARROW)}
      />
      <div className="mt-6 text-center">
        <MoreLink href="/decisions">Decisions</MoreLink>
      </div>
    </Section>
  )
}

/* Point 2: night on your side, day on Trevor's. Your Bobbin carries the answer across on one thread. */
type BobbinLayout = {
  id: string
  W: number
  H: number
  night: React.CSSProperties
  moon: Pt
  sun: Pt
  face: Pt
  r: number
  pts: Pt[]
  width: number
  question: Pt
  answer: Pt
  className: string
}

function BobbinArt(l: BobbinLayout) {
  const { W, H } = l
  return (
    <div className={cn("relative overflow-hidden rounded-xl border", l.className)} style={{ aspectRatio: `${W} / ${H}` }}>
      <div className="absolute bg-foreground" style={l.night} />
      <At x={l.moon[0]} y={l.moon[1]} w={W} h={H} className="flex translate-x-0 items-center gap-2 type-body whitespace-nowrap text-background">
        <Moon strokeWidth={1.5} className="size-4" />
        2:14 AM
      </At>
      <At x={l.sun[0]} y={l.sun[1]} w={W} h={H} className="flex -translate-x-full items-center gap-2 type-body whitespace-nowrap text-muted-foreground">
        <Sun strokeWidth={1.5} className="size-4" />
        10:14 AM
      </At>
      <Threads id={l.id} w={W} h={H} threads={[{ color: P.apricot, width: l.width, pts: l.pts }]} blend={false} className="absolute inset-0 size-full">
        {/* Your Bobbin: a painted face riding the start of the thread. */}
        <Knot cx={l.face[0]} cy={l.face[1]} r={l.r} color={P.apricot} />
        <circle cx={l.face[0] - l.r * 0.34} cy={l.face[1] - l.r * 0.17} r={l.r / 10} fill="currentColor" className="text-foreground" />
        <circle cx={l.face[0] + l.r * 0.38} cy={l.face[1] - l.r * 0.17} r={l.r / 10} fill="currentColor" className="text-foreground" />
      </Threads>
      <At x={l.question[0]} y={l.question[1]} w={W} h={H}>
        <p className="w-max max-w-64 rounded-xl rounded-br-sm bg-muted px-4 py-3 type-body">Should the app icon go blue too?</p>
      </At>
      <At x={l.answer[0]} y={l.answer[1]} w={W} h={H}>
        <p className="w-72 rounded-xl rounded-bl-sm border bg-background px-4 py-3 type-body">
          Keller decided blue last week, because cats can&apos;t see red.
        </p>
      </At>
    </div>
  )
}

function Bobbin() {
  return (
    <section id="bobbin" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-6xl px-6 pt-20 sm:pt-24">
        <h2 className="max-w-3xl type-display text-balance">Your Bobbin answers for you, even while you sleep.</h2>
        <BobbinArt
          id="bobbin"
          W={1600}
          H={800}
          night={{ inset: 0, right: "50%" }}
          moon={[120, 90]}
          sun={[1480, 90]}
          face={[260, 600]}
          r={58}
          pts={[
            [260, 600],
            [470, 660],
            [690, 560],
            [880, 520],
          ]}
          width={18}
          question={[1250, 250]}
          answer={[1100, 520]}
          className={cn("mt-12", WIDE)}
        />
        <BobbinArt
          id="bobbin-n"
          W={400}
          H={640}
          night={{ inset: 0, bottom: "50%" }}
          moon={[24, 34]}
          sun={[376, 612]}
          face={[90, 190]}
          r={36}
          pts={[
            [90, 190],
            [220, 220],
            [330, 290],
            [340, 420],
            [300, 500],
          ]}
          width={12}
          question={[170, 420]}
          answer={[210, 545]}
          className={cn("mt-10", NARROW)}
        />
        <div className="py-6">
          <MoreLink href="/bobbin">Bobbin</MoreLink>
        </div>
      </div>
    </section>
  )
}

/* Point 3: one thread per project. Beads are decisions; the Today line rings what needs you. */
const PROJECT_ROWS = [
  { name: "Whiskr", color: P.sky, beads: [0.11, 0.31, 0.48], ring: true },
  { name: "Recall", color: P.rose, beads: [0.19, 0.43], ring: false },
  { name: "Launch site", color: P.leaf, beads: [0.09, 0.27, 0.54], ring: true },
  { name: "Onboarding", color: P.lavender, beads: [0.36], ring: false },
]

function ProjectsArt({
  id,
  W,
  H,
  x0,
  len,
  amp,
  ys,
  width,
  bead,
  labelAbove,
  className,
}: {
  id: string
  W: number
  H: number
  x0: number
  len: number
  amp: number
  ys: number[]
  width: number
  bead: number
  labelAbove?: number
  className: string
}) {
  const today = 0.66
  const at = (f: number, i: number): Pt => [x0 + f * len, ys[i] + Math.sin(f * 7 * 1.3 + i) * amp]
  const wave = (i: number): Pt[] => Array.from({ length: 8 }, (_, k) => at(k / 7, i))
  const tx = x0 + today * len
  return (
    <div className={cn("relative", className)} style={{ aspectRatio: `${W} / ${H}` }}>
      <Threads id={id} w={W} h={H} threads={PROJECT_ROWS.map((r, i) => ({ color: r.color, width, pts: wave(i) }))} className="absolute inset-0 size-full">
        <line x1={tx} x2={tx} y1={H * 0.07} y2={H * 0.96} stroke="currentColor" strokeWidth={2} className="text-foreground" />
        {PROJECT_ROWS.map((r, i) =>
          r.beads.map((f) => {
            const [x, y] = at(f, i)
            return <Knot key={`${r.name}${f}`} cx={x} cy={y} r={bead} color={r.color} />
          }),
        )}
        {PROJECT_ROWS.map((r, i) => {
          if (!r.ring) return null
          const [x, y] = at(today, i)
          return <circle key={r.name} cx={x} cy={y} r={bead * 2} fill="none" stroke="currentColor" strokeWidth={3} className="text-foreground" />
        })}
      </Threads>
      {PROJECT_ROWS.map((r, i) => (
        <At key={r.name} x={labelAbove ? 0 : 20} y={ys[i] - (labelAbove ?? 0)} w={W} h={H} className="translate-x-0 type-body font-medium">
          {r.name}
        </At>
      ))}
      <At x={tx} y={H * 0.03} w={W} h={H} className="type-body text-muted-foreground">
        Today
      </At>
    </div>
  )
}

function Projects() {
  return (
    <Section id="projects" tone="layer">
      <h2 className="max-w-3xl type-display text-balance">See every project at a glance.</h2>
      <ProjectsArt id="projects" W={1600} H={700} x0={260} len={1340} amp={22} ys={[140, 290, 440, 590]} width={14} bead={12} className={cn("mt-12", WIDE)} />
      <ProjectsArt
        id="projects-n"
        W={400}
        H={560}
        x0={8}
        len={384}
        amp={10}
        ys={[110, 230, 350, 470]}
        width={10}
        bead={8}
        labelAbove={42}
        className={cn("mt-10", NARROW)}
      />
      <div className="mt-6">
        <MoreLink href="/projects">Projects</MoreLink>
      </div>
    </Section>
  )
}

/* Everything else: a bento grid, a title and a small thread drawing each. */
const MOTIFS: Record<string, { threads: ThreadSpec[]; knots?: [number, number, string][] }> = {
  Clashes: {
    threads: [
      { color: P.sky, pts: [[20, 60], [140, 70], [230, 120]] },
      { color: P.rose, pts: [[380, 190], [290, 160], [250, 128]] },
    ],
    knots: [[240, 124, P.forest]],
  },
  "Context docs": {
    threads: [{ color: P.leaf, pts: [[20, 170], [120, 170], [180, 120], [150, 70], [110, 100], [160, 160], [260, 170], [380, 160]] }],
  },
  "Log from chats": {
    threads: [{ color: P.apricot, pts: [[20, 60], [130, 140], [260, 90], [360, 140]] }],
    knots: [[360, 140, P.apricot]],
  },
  "Every version kept": {
    threads: [{ color: P.lavender, pts: [[20, 110], [120, 90], [220, 130], [380, 100]] }],
    knots: [
      [80, 98, P.lavender],
      [160, 104, P.lavender],
      [240, 128, P.lavender],
      [320, 108, P.forest],
    ],
  },
  "Guests see their project": {
    threads: [{ color: P.rose, pts: [[20, 150], [150, 150], [210, 80], [150, 50], [120, 110], [220, 150], [380, 140]] }],
  },
  "Desktop overlay": {
    threads: [{ color: P.sky, pts: [[20, 170], [200, 160], [320, 110], [350, 40]] }],
  },
}

function Bento() {
  const items = [
    { title: "Clashes", href: "/decisions" },
    { title: "Context docs", href: "/projects" },
    { title: "Log from chats", href: "/bobbin" },
    { title: "Every version kept", href: "/decisions" },
    { title: "Guests see their project", href: "/security" },
    { title: "Desktop overlay", href: "/download" },
  ]
  return (
    <Section id="features">
      <h2 className="max-w-2xl type-display text-balance">And everything around it.</h2>
      <div className="mt-12 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c) => {
          const m = MOTIFS[c.title]
          return (
            <Link key={c.title} href={c.href} className="group flex flex-col gap-4">
              <Threads id={`m-${c.title.replace(/\W/g, "")}`} w={400} h={220} threads={m.threads} className="w-full">
                {m.knots?.map(([x, y, col]) => (
                  <Knot key={`${x}${y}`} cx={x} cy={y} r={11} color={col} />
                ))}
              </Threads>
              <span className="flex items-center gap-1.5 type-prose font-medium">
                {c.title}
                <ArrowRight strokeWidth={1.5} className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
            </Link>
          )
        })}
      </div>
    </Section>
  )
}

/* Three steps strung on one thread. */
function Steps() {
  const steps = ["Download Whyspace", "Connect your AI tool", "Chat as usual"]
  return (
    <Section id="how-it-works" className="py-16 sm:py-16">
      <div className="relative">
        <Threads
          id="steps"
          w={1200}
          h={80}
          threads={[{ color: P.leaf, width: 12, pts: [[40, 40], [300, 30], [600, 50], [900, 32], [1160, 42]] }]}
          className="absolute inset-x-0 top-0 hidden w-full md:block"
        />
        <ol className="relative grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s} className="flex flex-col items-start gap-4 md:items-center md:text-center">
              <span className="flex size-12 items-center justify-center rounded-full border bg-background type-title">{i + 1}</span>
              <p className="type-prose font-medium">{s}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

function Testimonials() {
  return (
    <Section tone="layer">
      <div className="grid gap-12 md:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <figure key={i} className="flex flex-col">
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
        <h2 className="type-display">Start free.</h2>
        <MoreLink href="/pricing">Pricing</MoreLink>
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
