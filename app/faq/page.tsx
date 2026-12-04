import type { Metadata } from "next"
import { ClosingBand, FaqList, PageHero, PageShell, Section } from "@/components/mid"
import { HOME_FAQ } from "@/lib/site"

export const metadata: Metadata = { title: "FAQ · Whyspace" }

const GROUPS = [
  { title: "The basics", items: HOME_FAQ },
  {
    title: "Bobbin",
    items: [
      { q: "Does my Bobbin pretend to be me?", a: "No. It always speaks as your Bobbin, and it names you." },
      { q: "Can I turn it off?", a: "Yes. Settings › Bobbin has Answer, Draft and Off." },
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
    <PageShell>
      <PageHero title="Questions and answers" />
      {GROUPS.map((g) => (
        <Section key={g.title} className="grid gap-8 py-12 sm:py-12 lg:grid-cols-3">
          <h2 className="type-title">{g.title}</h2>
          <div className="lg:col-span-2">
            <FaqList items={g.items} />
          </div>
        </Section>
      ))}
      <ClosingBand />
    </PageShell>
  )
}
