import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, ChevronDown, Copy, Download, Info, Lock, Moon, Search, TriangleAlert } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CopyAddress } from "@/components/copy-address"
import { DesktopScene } from "@/components/download/desktop-scene"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { HOME_FAQ } from "@/lib/site"
import { WhyspaceIcon } from "@/components/brand/logo"
import { CardWash, Ribbon, Scene, Wash, type WashColor } from "@/components/brand/paint"
import { THREAD } from "@/components/brand/ink"
import { ThreadBow, ThreadCarry, ThreadLine, ThreadLoop, ThreadSpool } from "@/components/brand/thread-art"
import { Reveal } from "@/components/reveal"
import { AppWindow } from "@/components/ds/app-window"
import { Bento, BentoTile } from "@/components/ds/bento"
import { FeatureCard, LinkCard, MoreLink, QuoteCard } from "@/components/ds/cards"
import { ChatBubble } from "@/components/ds/chat-bubble"
import { DecisionSlip } from "@/components/ds/decision-slip"
import { DsNav, type NavGroup } from "@/components/ds/ds-nav"
import { ChangelogEntry, Faq, PostCard, PricingCard } from "@/components/ds/blocks"
import { Code, Group, Section, Specimen } from "@/components/ds/kit"
import { Choices, DialogSpecimen, FormFields, InputStates, MenuSpecimen, TabsSpecimen, TooltipSpecimen } from "@/components/ds/specimens"
import { LogoStrip } from "@/components/ds/logo-strip"
import { MotionDemo } from "@/components/ds/motion-demo"
import { Band, SectionTitle } from "@/components/ds/section"
import { ToolMark } from "@/components/tool-mark"
import { TOOL_MARKS } from "@/lib/tool-marks"

// The site's design system, laid out like the app's Components screen (#/dev): the list of parts on the
// left, each part on the right with its kinds in the margin. From small to big (Keller, Dec 6): foundations,
// the basic components, navigation, blocks made of components, page patterns, then the visuals (paper,
// watercolor, the thread). Not linked from the site; for the team.

export const metadata: Metadata = { title: "Design system · Whyspace", robots: { index: false } }

const GROUPS: NavGroup[] = [
  {
    group: "Foundations",
    parts: [
      { id: "color", label: "Color" },
      { id: "type", label: "Type" },
      { id: "shape", label: "Corners and space" },
      { id: "icons", label: "Icons" },
      { id: "motion", label: "Motion" },
    ],
  },
  {
    group: "Components",
    parts: [
      { id: "buttons", label: "Buttons" },
      { id: "links", label: "Links" },
      { id: "badges", label: "Badges" },
      { id: "inputs", label: "Inputs" },
      { id: "choices", label: "Checkbox and switch" },
      { id: "tabs", label: "Tabs" },
      { id: "accordion", label: "Accordion" },
      { id: "menus", label: "Menus and dialogs" },
      { id: "people", label: "Avatars and keys" },
      { id: "table", label: "Table" },
    ],
  },
  {
    group: "Navigation",
    parts: [{ id: "nav", label: "Nav and footer" }],
  },
  {
    group: "Blocks",
    parts: [
      { id: "section-title", label: "Section titles" },
      { id: "cards", label: "Cards" },
      { id: "bento", label: "Bento" },
      { id: "product", label: "Product pieces" },
    ],
  },
  {
    group: "Page patterns",
    parts: [
      { id: "hero", label: "Hero" },
      { id: "feature", label: "Feature" },
      { id: "card-row", label: "Card row" },
      { id: "closing", label: "Closing" },
    ],
  },
  {
    group: "Visuals",
    parts: [
      { id: "paper", label: "Paper" },
      { id: "watercolor", label: "Watercolor" },
      { id: "thread", label: "Thread" },
    ],
  },
]

function Swatch({ name, token, className }: { name: string; token: string; className: string }) {
  return (
    <Specimen name={token} note={name} className="w-full">
      <div className={cn("h-16 w-full rounded-xl border border-foreground/5", className)} />
    </Specimen>
  )
}

const APP_COLORS: [string, string, string][] = [
  ["Paper", "bg-paper", "bg-paper"],
  ["Layer", "bg-layer", "bg-layer"],
  ["Border", "border", "bg-border"],
  ["Muted text", "text-muted-foreground", "bg-muted-foreground"],
  ["Ink", "text-ink", "bg-ink"],
  ["Primary actions only", "bg-primary", "bg-forest"],
  ["Deleting only", "text-destructive", "bg-rose-ink"],
]
const PIGMENTS: [string, string, string][] = [
  ["Leaf", "leaf", "bg-leaf"],
  ["Apricot", "apricot", "bg-apricot"],
  ["Sky", "sky", "bg-sky"],
  ["Rose", "rose", "bg-rose"],
  ["Lavender", "lavender", "bg-lavender"],
  ["Night", "night", "bg-night"],
]
const WASHES: [string, string, string][] = [
  ["Leaf wash", "leaf-wash", "bg-leaf-wash"],
  ["Apricot wash", "apricot-wash", "bg-apricot-wash"],
  ["Sky wash", "sky-wash", "bg-sky-wash"],
  ["Rose wash", "rose-wash", "bg-rose-wash"],
  ["Lavender wash", "lavender-wash", "bg-lavender-wash"],
]

const TYPE: [string, string, string, string, "new" | "app"][] = [
  ["type-mega", "Serif 64 to 120", "type-mega", "Decide once.", "new"],
  ["type-hero", "Serif 48 to 80", "type-hero", "Every agent, on the same page.", "new"],
  ["type-display-xl", "Serif 40 to 56", "type-display-xl", "Your Bobbin answers while you sleep.", "new"],
  ["type-display", "Serif 36", "type-display", "See every project at a glance.", "app"],
  ["type-title", "Serif 28", "type-title", "Asks before it goes against a decision.", "app"],
  ["type-heading", "Serif 20", "type-heading", "A context doc for every project.", "app"],
  ["type-lead", "Sans 18 to 22", "type-lead", "Whyspace turns everyday chats with AI into one source of truth for your team.", "new"],
  ["type-prose", "Sans 18", "type-prose", "Teammates ask your Bobbin instead of waiting for you.", "app"],
  ["type-subhead", "Sans 16, 600", "type-subhead", "Meet your Bobbin", "new"],
  ["type-body", "Sans 14", "type-body", "Decided last week, once the payment bug was fixed.", "app"],
  ["type-label", "Sans 12, 500", "type-label", "Mobile app · 2 new decisions", "app"],
]

const RADII: [string, string, string][] = [
  ["10", "rounded-button", "rounded-button"],
  ["16", "rounded-lg", "rounded-lg"],
  ["16", "rounded-window", "rounded-window"],
  ["24", "rounded-card", "rounded-card"],
  ["Pill", "rounded-full", "rounded-full"],
]

const DURATIONS: [string, string, string][] = [
  ["--duration-quick", "200 ms", "Hover and press"],
  ["--duration-settle", "450 ms", "Cards and menus"],
  ["--duration-reveal", "800 ms", "A section rising in"],
  ["--duration-bloom", "1600 ms", "Watercolor coming up, a thread painting on"],
  ["--duration-loop", "40 s", "The logo strip"],
]

function Curve({ name, token, cb }: { name: string; token: string; cb: [number, number, number, number] }) {
  const [a, b, c, d] = cb
  return (
    <Specimen name={token} note={name} className="w-full">
      <div className="w-full rounded-card bg-layer p-6">
        <svg viewBox="-6 -6 112 112" className="h-28 w-full overflow-visible" aria-hidden>
          <rect width={100} height={100} fill="none" className="stroke-border" strokeDasharray="2 3" />
          <path d={`M0 100 C ${a * 100} ${100 - b * 100}, ${c * 100} ${100 - d * 100}, 100 0`} fill="none" className="stroke-primary" strokeWidth={2.5} />
        </svg>
      </div>
    </Specimen>
  )
}

function Ctas({ center }: { center?: boolean }) {
  return (
    <div className={cn("flex flex-wrap gap-3", center && "justify-center")}>
      <Button size="xl" nativeButton={false} render={<Link href="/download" />}>
        <Download strokeWidth={1.5} />
        Download
      </Button>
      <Button size="xl" variant="outline" nativeButton={false} render={<Link href="/demo" />}>
        Request a demo
      </Button>
    </div>
  )
}

function ClashChat() {
  return (
    <div className="rounded-2xl bg-background p-5">
      <p className="mb-3 type-label text-muted-foreground">AI chat</p>
      <p className="ml-auto w-fit rounded-2xl bg-muted px-4 py-2.5 type-body">Move the beta to April.</p>
      <p className="mt-4 flex items-center gap-1.5 type-label text-destructive">
        <TriangleAlert strokeWidth={1.5} className="size-3.5" />
        Goes against a decision
      </p>
      <p className="mt-1.5 max-w-md type-body">The team decided to launch the beta on March 3. Ask them before changing it?</p>
    </div>
  )
}

/** A page pattern shown at its own size, in a frame. */
function Frame({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("relative isolate overflow-hidden rounded-card border bg-background", className)}>{children}</div>
}

/** A thread picture on its own, in a tile. */
function ThreadTile({ name, note, children }: { name: string; note: string; children: React.ReactNode }) {
  return (
    <Specimen name={name} note={note} className="w-full">
      <div className="flex h-48 w-full items-center justify-center overflow-hidden rounded-card border">{children}</div>
    </Specimen>
  )
}

export default function DesignSystem() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 gap-14 px-page">
      <aside className="sticky top-0 hidden h-svh w-44 shrink-0 overflow-y-auto pt-14 pb-10 md:block">
        <DsNav groups={GROUPS} className="flex flex-col gap-7" />
      </aside>
      <main className="min-w-0 flex-1 pt-14 pb-32">
        <header className="flex flex-col gap-4 pb-16">
          <Link href="/" className="flex w-fit items-center gap-1.5 type-label font-normal text-muted-foreground hover:text-foreground">
            <ArrowLeft strokeWidth={1.5} className="size-3.5" />
            Back to whyspace.app
          </Link>
          <h1 className="type-display">Design system</h1>
        </header>
        <DsNav groups={GROUPS} className="mb-12 flex gap-8 overflow-x-auto pb-2 md:hidden" />

        {/* Foundations */}

        {/* Foundations */}
        <Section id="color" title="Color">
          <Group title="From the app">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {APP_COLORS.map(([n, t, c]) => (
                <Swatch key={t} name={n} token={t} className={c} />
              ))}
            </div>
          </Group>
          <Group title="Pigments" note="Paint only">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {PIGMENTS.map(([n, t, c]) => (
                <Swatch key={t} name={n} token={t} className={c} />
              ))}
            </div>
          </Group>
          <Group title="Washes">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {WASHES.map(([n, t, c]) => (
                <Swatch key={t} name={n} token={t} className={c} />
              ))}
            </div>
          </Group>
        </Section>

        <Section id="type" title="Type">
          {TYPE.map(([token, size, cls, sample, from]) => (
            <Group
              key={token}
              title={token}
              note={
                <>
                  {size}
                  <span className={cn("block", from === "new" && "text-primary")}>{from === "new" ? "New for the site" : "From the app"}</span>
                </>
              }
            >
              <p className={cn(cls, "text-balance")}>{sample}</p>
            </Group>
          ))}
        </Section>

        <Section id="shape" title="Corners and space">
          <Group title="Corners">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
              {RADII.map(([n, t, c]) => (
                <Specimen key={t} name={t} note={n} className="w-full">
                  <div className={cn("h-20 w-full border bg-layer", c)} />
                </Specimen>
              ))}
            </div>
          </Group>
          <Group title="Rhythm">
            <div className="grid gap-4 sm:grid-cols-2">
              <Specimen name="py-section" note="96 to 160 above and below a section">
                <div className="w-10 rounded-lg bg-leaf-wash py-section" />
              </Specimen>
              <Specimen name="px-page" note="24 to 64 at the page's sides" className="w-full">
                <div className="h-10 w-full rounded-lg bg-sky-wash">
                  <div className="h-full w-page rounded-lg bg-sky/40" />
                </div>
              </Specimen>
            </div>
          </Group>
        </Section>

        <Section id="icons" title="Icons">
          <Group title="Lucide" note="1.5 stroke, 16 or 20">
            <div className="flex flex-wrap items-center gap-6 text-foreground">
              {[Download, ArrowRight, Check, ChevronDown, Lock, Moon, Info, Copy].map((I, i) => (
                <I key={i} strokeWidth={1.5} className="size-5" />
              ))}
            </div>
          </Group>
        </Section>

        <Section id="motion" title="Motion">
          <Group title="Curves">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Curve name="Things arrive and rest" token="ease-settle" cb={[0.22, 1, 0.36, 1]} />
              <Curve name="Things move across" token="ease-glide" cb={[0.65, 0, 0.35, 1]} />
            </div>
          </Group>
          <Group title="Durations">
            <div className="flex flex-col divide-y">
              {DURATIONS.map(([t, v, use]) => (
                <div key={t} className="grid grid-cols-(--duration-cols) py-2.5 first:pt-0">
                  <Code>{t}</Code>
                  <span className="type-body">{v}</span>
                  <span className="type-body text-muted-foreground">{use}</span>
                </div>
              ))}
            </div>
          </Group>
          <Group title="Moves">
            <div className="grid gap-4 sm:grid-cols-2">
              <MotionDemo title="Rise: a section comes up and sharpens">
                <div className="text-center">
                  <p className="type-title">See every project.</p>
                  <div className="mx-auto mt-3 h-2 w-40 rounded-full bg-border" />
                </div>
              </MotionDemo>
              <MotionDemo title="Bloom: the watercolor spreads in from a corner" kind="bloom">
                <div className="relative isolate h-56 w-full">
                  <Wash color="leaf" corner="top-left" seed={4} strength={0.2} bloom className="top-0 left-0 h-56 w-full" />
                </div>
              </MotionDemo>
              <MotionDemo title="Land: a new decision drops in" kind="land">
                <DecisionSlip className="w-60" />
              </MotionDemo>
              <MotionDemo title="Draw: the thread paints itself on" kind="draw">
                <ThreadLoop draw className="w-full" />
              </MotionDemo>
            </div>
          </Group>
        </Section>


        {/* Components */}

        <Section id="buttons" title="Buttons">
          <Group title="Call to action" note="size xl">
            <div className="flex flex-wrap items-center gap-3">
              <Button size="xl">
                <Download strokeWidth={1.5} />
                Download
              </Button>
              <Button size="xl" variant="outline">
                Request a demo
              </Button>
            </div>
          </Group>
          <Group title="In the nav" note="size lg">
            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" className="px-5">
                <Download strokeWidth={1.5} />
                Download
              </Button>
              <Button size="lg" variant="outline" className="px-5">
                Sign in
              </Button>
              <Button disabled size="lg" className="px-5">
                Coming soon
              </Button>
            </div>
          </Group>
          <Group title="Variants" note="The app's">
            <div className="flex flex-wrap items-center gap-3">
              <Button>Download</Button>
              <Button variant="outline">Request a demo</Button>
              <Button variant="secondary">Pinned</Button>
              <Button variant="ghost">Product</Button>
              <Button variant="link">Read more</Button>
            </div>
          </Group>
          <Group title="Quiet" note="Ghost and icon">
            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" variant="ghost">
                Product
                <ChevronDown strokeWidth={1.5} />
              </Button>
              <Button size="icon" variant="outline" aria-label="Copy">
                <Copy strokeWidth={1.5} />
              </Button>
            </div>
          </Group>
        </Section>


        <Section id="links" title="Links">
          <Group title="With an arrow" note="Under a section">
            <MoreLink href="/bobbin">Meet your Bobbin</MoreLink>
          </Group>
          <Group title="In text">
            <p className="max-w-md type-prose">
              Read the <Link href="/privacy" className="underline underline-offset-4 decoration-border hover:decoration-foreground">privacy policy</Link> before you connect an AI tool.
            </p>
          </Group>
        </Section>

        <Section id="badges" title="Badges">
          <Group title="Tags" note="Changelog, blog, plans">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">New</Badge>
              <Badge variant="outline">Product</Badge>
              <Badge variant="outline">Coming soon</Badge>
              <Badge variant="secondary">
                <span className="size-1.5 rounded-full bg-leaf" />
                All systems working
              </Badge>
            </div>
          </Group>
        </Section>

        <Section id="inputs" title="Inputs">
          <Group title="A form" note="Request a demo, contact">
            <FormFields />
          </Group>
          <Group title="States">
            <InputStates />
          </Group>
          <Group title="Search" note="Help">
            <div className="flex max-w-md items-center gap-2 rounded-lg border px-3 focus-within:border-ring">
              <Search strokeWidth={1.5} className="size-4 text-muted-foreground" />
              <input placeholder="Search help" className="h-10 flex-1 bg-transparent type-body outline-none" />
            </div>
          </Group>
          <Group title="Copy" note="An address to paste">
            <div className="max-w-md [&>div]:mt-0">
              <CopyAddress value="https://mcp.whyspace.app/mcp" />
            </div>
          </Group>
        </Section>

        <Section id="choices" title="Checkbox and switch">
          <Group title="Choices">
            <Choices />
          </Group>
        </Section>

        <Section id="tabs" title="Tabs">
          <Group title="Segments and lines" note="Download picker, blog filter">
            <TabsSpecimen />
          </Group>
        </Section>

        <Section id="accordion" title="Accordion">
          <Group title="FAQ" note="One open at a time">
            <Faq items={HOME_FAQ.slice(0, 4)} className="max-w-2xl" />
          </Group>
        </Section>

        <Section id="menus" title="Menus, tooltips and dialogs">
          <Group title="Menu" note="The nav's groups">
            <MenuSpecimen />
          </Group>
          <Group title="Tooltip">
            <TooltipSpecimen />
          </Group>
          <Group title="Dialog">
            <DialogSpecimen />
          </Group>
        </Section>

        <Section id="people" title="Avatars and keys">
          <Group title="Avatar" note="Quotes, the signed-in nav">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>D</AvatarFallback>
              </Avatar>
              <Avatar size="lg">
                <AvatarFallback>P</AvatarFallback>
              </Avatar>
            </div>
          </Group>
          <Group title="Keys" note="Shortcuts">
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>⇧</Kbd>
              <Kbd>Y</Kbd>
            </KbdGroup>
          </Group>
        </Section>

        <Section id="table" title="Table">
          <Group title="Reading" note="Plans, reading tables">
            <Table className="max-w-2xl">
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>What it does</TableHead>
                  <TableHead>Where</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ["Supabase", "Database and sign-in", "United States"],
                  ["Vercel", "Hosting", "United States"],
                  ["Resend", "Email", "United States"],
                ].map(([a, b, c]) => (
                  <TableRow key={a}>
                    <TableCell>{a}</TableCell>
                    <TableCell>{b}</TableCell>
                    <TableCell>{c}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Group>
        </Section>

        {/* Navigation */}

        <Section id="nav" title="Nav and footer">
          <Group title="Nav" note="Signed out">
            <div className="overflow-hidden rounded-card border [&_header]:static">
              <SiteHeader />
            </div>
          </Group>
          <Group title="Footer">
            <div className="overflow-hidden rounded-card border">
              <SiteFooter />
            </div>
          </Group>
        </Section>

        {/* Blocks: bigger pieces made of components */}

        <Section id="section-title" title="Section titles">
          <Group title="Left">
            <SectionTitle title="Your Bobbin answers while you sleep." />
          </Group>
          <Group title="Centered">
            <SectionTitle title="Everything else your team needs." center />
          </Group>
        </Section>

        <Section id="cards" title="Cards">
          <Group title="Feature">
            <FeatureCard title="Every decision, with the why." wash="leaf" className="max-w-sm">
              <DecisionSlip className="w-64" />
            </FeatureCard>
          </Group>
          <Group title="Quote" note="Placeholder until there are real quotes">
            <QuoteCard className="max-w-sm" />
          </Group>
          <Group title="Link">
            <LinkCard title="Your Bobbin" href="/bobbin" className="max-w-sm" />
          </Group>
          <Group title="Pricing" note="The plan to pick is painted">
            <div className="grid gap-4 lg:grid-cols-2">
              <PricingCard pick name="Free" price="$0" line="For small teams getting started." cta="Download" href="/download" features={["Unlimited projects", "A Bobbin for every member", "Connect any AI tool"]} />
              <PricingCard name="Team" price="Price to come" line="For small product teams." cta="Request a demo" href="/demo" features={["Everything in Free", "Limited access for guests", "Version history"]} />
            </div>
          </Group>
          <Group title="Blog post">
            <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
              <PostCard tag="Product" title="Decide once, stay aligned." line="Why we built Whyspace." />
              <PostCard tag="Remote teams" title="Answers while you sleep." line="How a Bobbin works across time zones." wash="lavender" seed={5} />
            </div>
          </Group>
          <Group title="Changelog entry">
            <ChangelogEntry date="Dec 6" tag="New" title="The desktop app updates itself." line="New versions download in the background and install when you restart." />
          </Group>
        </Section>


        <Section id="bento" title="Bento">
          <Group title="Grid" note="One, wide or big tiles">
            <Bento>
              <BentoTile title="Asks before it goes against a decision." size="big" wash="rose" seed={3}>
                <ClashChat />
              </BentoTile>
              <BentoTile title="A context doc for every project.">
                <div className="space-y-2 rounded-xl bg-background p-4">
                  <div className="h-2 w-3/4 rounded-full bg-border" />
                  <div className="h-2 w-11/12 rounded-full bg-border" />
                  <div className="h-2 w-1/2 rounded-full bg-border" />
                </div>
              </BentoTile>
              <BentoTile title="Every change is kept." wash="lavender" seed={6}>
                <ThreadSpool className="ml-auto w-40" />
              </BentoTile>
              <BentoTile title="Works with the AI tools your team already uses." size="wide" wash="apricot" seed={2}>
                <div className="flex flex-wrap items-center gap-4">
                  {TOOL_MARKS.map((m) => (
                    <ToolMark key={m.name} name={m.name} className="size-7" />
                  ))}
                </div>
              </BentoTile>
              <BentoTile title="Private to your workspace." size="wide">
                <Lock strokeWidth={1.5} className="size-5" />
              </BentoTile>
              <BentoTile title="Catch up in one line." size="wide" wash="sky" seed={8}>
                <p className="type-body text-muted-foreground">2 new decisions in Mobile app since you looked.</p>
              </BentoTile>
            </Bento>
          </Group>
        </Section>


        <Section id="product" title="Product pieces">
          <Group title="Decision slip">
            <div className="flex flex-wrap gap-6">
              <Specimen name="Decided">
                <DecisionSlip />
              </Specimen>
              <Specimen name="Open">
                <DecisionSlip open text="Which day does the beta open?" from="Asked by a PM" />
              </Specimen>
            </div>
          </Group>
          <Group title="Chat bubble">
            <div className="flex max-w-md flex-col gap-3">
              <ChatBubble who="Teammate · 10:14 AM in London">Is the beta still launching on March 3?</ChatBubble>
              <ChatBubble who="Your Bobbin · 2:14 AM for you" face="lavender" className="ml-auto">
                Yes. That was decided last week.
              </ChatBubble>
            </div>
          </Group>
          <Group title="App window">
            <AppWindow />
          </Group>
          <Group title="Desktop scene" note="The download page">
            <div className="overflow-hidden rounded-card border">
              <DesktopScene />
            </div>
          </Group>
          <Group title="Logo strip">
            <div className="overflow-hidden rounded-card bg-layer py-8">
              <LogoStrip />
            </div>
          </Group>
        </Section>


        {/* Page patterns, each in a frame at its own size */}

        <Section id="hero" title="Hero">
          <Group title="Centered" note="Thread behind the picture, watercolor in the top corners">
            <Frame>
              <Wash color="leaf" corner="top-left" />
              <Wash color="sky" corner="top-right" seed={7} />
              <div className="px-page pt-20 text-center">
                <Reveal>
                  <h1 className="mx-auto max-w-4xl type-hero text-balance">Your team&apos;s decisions, available to every agent.</h1>
                </Reveal>
                <Reveal order={1}>
                  <p className="mx-auto mt-6 max-w-xl type-lead text-balance text-muted-foreground">
                    Whyspace turns everyday chats with AI into one source of truth for your team.
                  </p>
                </Reveal>
                <Reveal order={2} className="mt-9">
                  <Ctas center />
                </Reveal>
              </div>
              <div className="relative mt-6 px-8 pt-24">
                <ThreadLine draw clearMiddle className="absolute inset-x-0 top-0 -z-10 w-full" />
                <Reveal order={3}>
                  <AppWindow />
                </Reveal>
              </div>
              <div className="py-14">
                <LogoStrip />
              </div>
            </Frame>
          </Group>
        </Section>

        <Section id="feature" title="Feature">
          <Group title="Title and picture" note="The thread carries the picture's story">
            <Frame>
              <Band inner="grid items-center gap-10 lg:grid-cols-2">
                <Reveal>
                  <SectionTitle title="Your Bobbin answers while you sleep." />
                  <div className="mt-8">
                    <MoreLink href="/bobbin">Meet your Bobbin</MoreLink>
                  </div>
                </Reveal>
                <Reveal order={1}>
                  <ThreadCarry draw className="w-full" />
                  <div className="flex flex-col gap-5 px-6 pt-4">
                    <ChatBubble who="Teammate · 10:14 AM in London">Is the beta still launching on March 3?</ChatBubble>
                    <p className="flex items-center gap-1.5 type-label text-muted-foreground">
                      <Moon strokeWidth={1.5} className="size-3.5" />
                      You&apos;re asleep
                    </p>
                    <ChatBubble who="Your Bobbin · 2:14 AM for you" face="lavender" className="ml-auto">
                      Yes, March 3. That was decided last week, once the payment bug was fixed.
                    </ChatBubble>
                  </div>
                </Reveal>
              </Band>
            </Frame>
          </Group>
          <Group title="Between sections">
            <Frame>
              <Reveal>
                <ThreadLoop draw className="w-full" />
              </Reveal>
            </Frame>
          </Group>
        </Section>

        <Section id="card-row" title="Card row">
          <Group title="Centered title">
            <Frame>
              <Band>
                <Reveal>
                  <SectionTitle title="Everything else your team needs." center />
                </Reveal>
                <div className="mt-12 grid gap-4 md:grid-cols-3">
                  <Reveal order={0}>
                    <FeatureCard title="Every decision, with the why." wash="leaf">
                      <DecisionSlip className="w-56" />
                    </FeatureCard>
                  </Reveal>
                  <Reveal order={1}>
                    <FeatureCard title="Your Bobbin answers for you." wash="lavender" seed={3}>
                      <ChatBubble who="Your Bobbin" face="lavender" className="w-56">
                        Yes, March 3.
                      </ChatBubble>
                    </FeatureCard>
                  </Reveal>
                  <Reveal order={2}>
                    <FeatureCard title="Every project at a glance." wash="sky" seed={5}>
                      <div className="grid w-56 grid-cols-2 gap-2">
                        {["bg-apricot", "bg-sky", "bg-lavender", "bg-rose"].map((c) => (
                          <div key={c} className="flex items-center gap-2 rounded-lg bg-background p-3">
                            <span className={cn("size-2 rounded-full", c)} />
                            <span className="h-2 flex-1 rounded-full bg-border" />
                          </div>
                        ))}
                      </div>
                    </FeatureCard>
                  </Reveal>
                </div>
              </Band>
            </Frame>
          </Group>
        </Section>

        <Section id="closing" title="Closing">
          <Group title="Slogan" note="Grain, watercolor in two corners, the thread tied">
            <Frame className="paper-grain">
              <Wash color="apricot" corner="bottom-left" seed={9} />
              <Wash color="leaf" corner="top-right" seed={5} />
              <div className="px-page py-section text-center">
                <Reveal>
                  <WhyspaceIcon className="mx-auto size-20" />
                </Reveal>
                <Reveal order={1}>
                  <ThreadBow draw className="mx-auto -mt-2 w-full max-w-lg" />
                </Reveal>
                <Reveal order={1}>
                  <h2 className="mt-4 type-mega">Decide once.</h2>
                </Reveal>
                <Reveal order={2} className="mt-10">
                  <Ctas center />
                </Reveal>
              </div>
            </Frame>
          </Group>
        </Section>

        {/* Visuals: paper, watercolor and the thread */}

        <Section id="paper" title="Paper">
          <Group title="Ground">
            <div className="grid gap-4 sm:grid-cols-2">
              <Specimen name="bg-paper" className="w-full">
                <div className="h-32 w-full rounded-card border bg-paper" />
              </Specimen>
              <Specimen name="paper-grain" note="Closing bands and big moments" className="w-full">
                <div className="h-32 w-full rounded-card border paper-grain" />
              </Specimen>
            </div>
          </Group>
        </Section>

        <Section id="watercolor" title="Watercolor">
          <Group title="In a section" note="The nav's texture, in a corner, never behind the point">
            <Specimen name={'<Wash corner="top-left" />'} className="w-full">
              <Frame className="flex h-64 w-full items-end p-8">
                <Wash color="leaf" corner="top-left" className="h-56 w-96" />
                <Wash color="apricot" corner="bottom-right" seed={4} className="h-48 w-80" />
                <p className="type-title">Decide once.</p>
              </Frame>
            </Specimen>
          </Group>
          <Group title="On a card" note="Like the app's project cards">
            <Specimen name={'<CardWash color="sky" />'}>
              <div className="relative isolate h-40 w-72 overflow-hidden rounded-card bg-layer">
                <CardWash color="sky" />
              </div>
            </Specimen>
          </Group>
          <Group title="Colors">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
              {(["leaf", "apricot", "sky", "rose", "lavender"] as WashColor[]).map((c, i) => (
                <Specimen key={c} name={c} className="w-full">
                  <div className="relative isolate h-24 w-full overflow-hidden rounded-2xl border">
                    <Wash color={c} corner="top-left" seed={i + 3} className="h-40 w-64" />
                  </div>
                </Specimen>
              ))}
            </div>
          </Group>
        </Section>

        <Section id="thread" title="Thread">
          <Group title="The thread" note="One green, a cord, never a band">
            <div className="flex flex-wrap items-end gap-10">
              <Specimen name="THREAD" note="#4F6239">
                <span className="size-10 rounded-full" style={{ background: THREAD }} />
              </Specimen>
              <Specimen name="Cut off the edge" className="w-64">
                <Scene viewBox="0 0 300 20" className="w-full">
                  <Ribbon pts={[[0, 10], [300, 10]]} color={THREAD} w={6} start="none" end="none" opaque />
                </Scene>
              </Specimen>
              <Specimen name="Notched end" className="w-64">
                <Scene viewBox="0 0 300 20" className="w-full">
                  <Ribbon pts={[[0, 10], [282, 10]]} color={THREAD} w={6} start="none" end="notch" opaque />
                </Scene>
              </Specimen>
            </div>
          </Group>
          <Group title="What it carries" note="Color lives here, never in the thread">
            <div className="grid gap-4 sm:grid-cols-2">
              <ThreadTile name="<ThreadLine />" note="Decisions pegged on it, ● decided or ○ open">
                <ThreadLine className="w-full" />
              </ThreadTile>
              <ThreadTile name="<ThreadCarry />" note="A question to its answer">
                <ThreadCarry className="w-full" />
              </ThreadTile>
              <ThreadTile name="<ThreadSpool />" note="In a tile">
                <ThreadSpool className="w-56" />
              </ThreadTile>
              <ThreadTile name="<ThreadBow />" note="Settled">
                <ThreadBow className="w-full" />
              </ThreadTile>
            </div>
          </Group>
          <Group title="Between sections">
            <ThreadTile name="<ThreadLoop />" note="Paints itself on as it scrolls in">
              <ThreadLoop className="w-full" />
            </ThreadTile>
          </Group>
        </Section>

      </main>
    </div>
  )
}
