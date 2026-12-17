import type { Metadata } from "next"
import Image from "next/image"
import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PAGE } from "@/components/story/layout"
import { NavRoom, StoryNav } from "@/components/story/nav"

const SITE = "https://www.whyspace.app"

// The case study deck at its own address, for sharing by link (Keller, Dec 17), like /launch-video. Nothing on the
// site links here, and it stays out of search (the slides and the PDF too, through next.config.ts). The slides are
// the PDF's pages as pictures, so they show the same on every browser and phone.
const SLIDES = [
  "Whyspace. Your team’s decisions, available to every agent. AI Studio, Keller and Kelly, Fall 2026.",
  "Nobody reads the AI docs we send each other. Kelly sends a 14-page pricing plan written with AI, and you ask Claude what you need to know.",
  "It’s extra work, and the why gets lost on the way. Each teammate’s AI has to guess why we decided, and the guesses drift apart.",
  "AI agents made people faster, but not better at working together. 69% say AI agents raised their productivity; 17% say agents improved collaboration within their team (Stack Overflow Developer Survey, 2025).",
  "What teams use today: tools for the whole team, a central source of truth and keeping the why behind decisions overlap only in Whyspace. Who it’s for: small product teams that build with AI every day.",
  "One why guides many decisions. “We’ll have a free plan,” because our first launch is for small teams and students, and three decisions follow from that why. Over time, these reasons show how a team decides, and agents that learn them can take the small decisions off its plate.",
  "Whyspace: capture decisions in any AI chat, catch misalignment early, keep your team running 24/7, and track tasks in one place.",
  "Your team’s decisions, available to every agent. Whyspace turns everyday chats with AI into one source of truth for your team.",
]

export const metadata: Metadata = {
  title: "Case study · Whyspace",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Whyspace case study",
    url: `${SITE}/case-study`,
    description: "Your team’s decisions, available to every agent.",
    images: [{ url: `${SITE}/case-study/slide-1.jpg`, width: 1920, height: 1080 }],
  },
}

export default function CaseStudyPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <NavRoom />
        <section className={`${PAGE} flex flex-col items-center gap-6 pt-8 pb-section`}>
          {SLIDES.map((alt, i) => (
            <Image
              key={alt}
              src={`/case-study/slide-${i + 1}.jpg`}
              alt={alt}
              width={1920}
              height={1080}
              unoptimized
              preload={i === 0}
              className="w-full rounded-card border"
            />
          ))}
          <Button size="xl" className="mt-4" nativeButton={false} render={<a href="/case-study/whyspace-case-study.pdf" download />}>
            <Download strokeWidth={1.5} />
            Download the PDF
          </Button>
        </section>
      </main>
    </>
  )
}
