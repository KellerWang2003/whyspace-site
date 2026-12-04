import type { Metadata } from "next"
import Link from "next/link"
import { PageHero, PageShell, Section, Visual } from "@/components/mid"

export const metadata: Metadata = { title: "Blog · Whyspace" }

const POSTS = [
  { title: "Introducing Whyspace", line: "Why we built one place for your team's decisions." },
  { title: "Your AI keeps forgetting what your team decided", line: "What happens when every chat starts from zero." },
  { title: "How a team in three time zones stopped waiting on each other", line: "A story from the pilot." },
]

export default function BlogPage() {
  return (
    <PageShell>
      <PageHero title="Blog" />
      <Section className="grid gap-8 pt-0 md:grid-cols-3">
        {POSTS.map((p) => (
          <Link key={p.title} href="/blog" className="group">
            <Visual className="aspect-4/3" label="Cover art" />
            <h2 className="mt-5 type-prose font-medium group-hover:underline">{p.title}</h2>
            <p className="mt-1 type-body text-muted-foreground">{p.line}</p>
          </Link>
        ))}
      </Section>
    </PageShell>
  )
}
