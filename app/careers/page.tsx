import type { Metadata } from "next"
import { PageHero, PageShell, Section } from "@/components/mid"

export const metadata: Metadata = { title: "Careers · Whyspace" }

export default function CareersPage() {
  return (
    <PageShell>
      <PageHero title="Careers" line="We don't have open roles yet." />
      <Section className="pt-0 text-center">
        <p className="type-prose text-muted-foreground">Want to hear when we do? Write to us from the contact page.</p>
      </Section>
    </PageShell>
  )
}
