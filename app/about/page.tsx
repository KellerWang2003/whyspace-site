import type { Metadata } from "next"
import { ClosingBand, PageHero, PageShell, Prose, Section } from "@/components/mid"

export const metadata: Metadata = { title: "About · Whyspace" }

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero title="We help teams keep decisions in context." />
      <Section className="pt-0">
        <Prose>
          <p>
            Work moves between people and tools all day, and the reasons behind it get left behind. Teams spend
            hours explaining the same decisions again, now to their AI tools as well as to each other.
          </p>
          <p>Whyspace keeps those decisions in one place, so teams spend less time re-explaining and more time creating together.</p>
          <h2>The team</h2>
        </Prose>
        <div className="mx-auto mt-8 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="text-center">
              <div className="mx-auto aspect-square w-full rounded-full bg-muted" />
              <p className="mt-3 type-body font-medium">Name</p>
              <p className="type-body text-muted-foreground">Role</p>
            </div>
          ))}
        </div>
      </Section>
      <ClosingBand />
    </PageShell>
  )
}
