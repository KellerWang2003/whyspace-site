import type { Metadata } from "next"
import { PageHero, PageShell, Section } from "@/components/mid"

export const metadata: Metadata = { title: "Status · Whyspace" }

const SERVICES = ["Web app", "Desktop app", "AI tool connector", "Bobbin"]

export default function StatusPage() {
  return (
    <PageShell>
      <PageHero title="Status" line="A live status page comes later." />
      <Section className="mx-auto max-w-2xl pt-0">
        <ul className="divide-y rounded-xl border">
          {SERVICES.map((s) => (
            <li key={s} className="flex items-center justify-between px-5 py-4 type-prose">
              {s}
              <span className="type-body text-muted-foreground">Not tracked yet</span>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  )
}
