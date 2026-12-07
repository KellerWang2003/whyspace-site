import type { Metadata } from "next"
import { Download } from "lucide-react"
import { cn } from "cn"
import { CardWash } from "@/components/brand/paint"
import { WhyspaceIcon, WhyspaceLockup } from "@/components/brand/logo"
import { Reveal } from "@/components/reveal"
import { AppShot, SHOT_H, SHOT_W, type Shot } from "@/components/story/app-shot"
import { Fit } from "@/components/story/fit"
import { PAGE } from "@/components/story/layout"
import { StoryNav } from "@/components/story/nav"
import { PageHero, Words } from "@/components/story/page-kit"
import { Button } from "@/components/ui/button"
import { FACTS } from "@/lib/facts"

export const metadata: Metadata = { title: "Brand and press · Whyspace" }

// The logo, its colors, real pictures of the app and the words to describe it, for anyone writing about Whyspace.
// The logo files in public/brand are drawn from components/brand/logo.tsx: the painted logo as pictures on clear,
// and the flat trace (the logo at small sizes) as vectors. The app pictures are the site's own real screenshots.

function Files({ files }: { files: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {files.map((f) => (
        <Button key={f.href} variant="outline" nativeButton={false} render={<a href={f.href} download />} style={{ background: "var(--color-paper)" }}>
          <Download strokeWidth={1.5} />
          {f.label}
        </Button>
      ))}
    </div>
  )
}

const COLORS = [
  { name: "Forest", hex: "#40542E", swatch: "bg-forest" },
  { name: "Paper", hex: "#FDFDFC", swatch: "bg-paper border" },
]

const PICTURES: { shot: Shot; title: string; alt: string }[] = [
  { shot: "home", title: "A project’s Home", alt: "Whyspace: a project's Home, with its newest decisions on the right." },
  { shot: "decisions", title: "Decisions", alt: "Whyspace: every decision of a project in one table." },
  { shot: "board", title: "Active projects", alt: "Whyspace: the Projects overview, with what changed today in each project." },
  { shot: "chats", title: "Bobbin in a chat", alt: "Whyspace: a teammate asks you a question late at night, and your Bobbin answers it from a decision you made." },
]

export default function BrandPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <PageHero color="leaf" name="Brand and press" title="Logos, pictures and the words to go with them." buttons={false} />
        <section className="pt-20 sm:pt-28">
          <div className={cn(PAGE, "grid gap-4 lg:grid-cols-2")}>
            <Reveal>
              <div className="relative isolate flex h-full flex-col justify-between gap-16 overflow-hidden rounded-card p-7 sm:p-10">
                <CardWash color="leaf" seed={4} />
                <h2 className="type-title">Logo</h2>
                <WhyspaceLockup className="mx-auto w-full max-w-sm" />
                <Files
                  files={[
                    { label: "PNG", href: "/brand/whyspace-logo.png" },
                    { label: "SVG", href: "/brand/whyspace-logo.svg" },
                  ]}
                />
              </div>
            </Reveal>
            <Reveal order={1}>
              <div className="relative isolate flex h-full flex-col justify-between gap-16 overflow-hidden rounded-card p-7 sm:p-10">
                <CardWash color="sky" seed={6} />
                <h2 className="type-title">App icon</h2>
                <WhyspaceIcon className="mx-auto size-32" />
                <Files
                  files={[
                    { label: "PNG", href: "/brand/whyspace-icon.png" },
                    { label: "SVG", href: "/brand/whyspace-icon.svg" },
                  ]}
                />
              </div>
            </Reveal>
          </div>
          <div className={cn(PAGE, "mt-4 grid gap-4 sm:grid-cols-2")}>
            {COLORS.map((c, i) => (
              <Reveal key={c.name} order={i}>
                <div className="flex items-center gap-5 rounded-card bg-layer p-5">
                  <span className={cn("size-16 shrink-0 rounded-2xl", c.swatch)} />
                  <span>
                    <span className="block type-heading">{c.name}</span>
                    <span className="block font-mono type-body text-muted-foreground">{c.hex}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
        <section className="py-section">
          <div className={PAGE}>
            <h2 className="mb-14 max-w-2xl type-display-xl text-balance">Pictures of the app</h2>
            <div className="grid gap-x-4 gap-y-10 lg:grid-cols-2">
              {PICTURES.map((p, i) => (
                <Reveal key={p.shot} order={i % 2}>
                  <figure>
                    <div className="overflow-hidden rounded-card bg-layer p-3 sm:p-5">
                      <Fit width={SHOT_W} height={SHOT_H}>
                        <AppShot shot={p.shot} alt={p.alt} />
                      </Fit>
                    </div>
                    <figcaption className="mt-4 flex items-center justify-between gap-4">
                      <span className="type-heading">{p.title}</span>
                      <Button variant="outline" nativeButton={false} render={<a href={`/app-shots/${p.shot}.webp`} download />}>
                        <Download strokeWidth={1.5} />
                        Download
                      </Button>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <Words title="About Whyspace">
          <p>Your team’s decisions, available to every agent. Whyspace turns everyday chats with AI into one source of truth for your team.</p>
          <p>
            For press, write to <a href={`mailto:${FACTS.email ?? ""}`}>{FACTS.email}</a>.
          </p>
        </Words>
      </main>
    </>
  )
}
