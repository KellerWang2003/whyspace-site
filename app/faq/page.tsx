import type { Metadata } from "next"
import { Faq } from "@/components/ds/blocks"
import { Reveal } from "@/components/reveal"
import { StoryNav } from "@/components/story/nav"
import { PageHero } from "@/components/story/page-kit"
import { ClosingStory } from "@/components/story/sections"
import { HOME_FAQ } from "@/lib/site"

export const metadata: Metadata = { title: "FAQ · Whyspace" }

const GROUPS = [
  { title: "The basics", items: HOME_FAQ },
  {
    title: "Bobbin",
    items: [
      { q: "Does my Bobbin pretend to be me?", a: "No. It always speaks as your Bobbin, and it names you." },
      { q: "Can I turn it off?", a: "Yes. In Settings, choose Answer from my decisions, Draft for me or Off." },
    ],
  },
  {
    title: "Teams and access",
    items: [
      { q: "Who can see a project?", a: "Members see every project. People invited to one project see only that one." },
      { q: "Are there admins or leads?", a: "No. A workspace has one owner, and everyone else is a member." },
    ],
  },
]

export default function FaqPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <PageHero color="sky" name="FAQ" title="Questions and answers." buttons={false}>
          <div className="grid gap-16 pb-section">
            {GROUPS.map((g) => (
              <Reveal key={g.title}>
                <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
                  <h2 className="type-display text-balance">{g.title}</h2>
                  <Faq items={g.items} />
                </div>
              </Reveal>
            ))}
          </div>
        </PageHero>
        <ClosingStory />
      </main>
    </>
  )
}
