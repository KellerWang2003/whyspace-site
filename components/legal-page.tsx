import { PageHero, PageShell, Prose, Section } from "@/components/mid"

// Legal pages need real text before anyone outside the team sees the site. Until then they show their
// outline and say so.
export function LegalPage({ title, headings }: { title: string; headings: string[] }) {
  return (
    <PageShell>
      <PageHero title={title} />
      <Section className="pt-0">
        <Prose>
          <p className="rounded-lg border border-dashed bg-muted p-4 type-body">This page needs its real text before launch.</p>
          {headings.map((h) => (
            <div key={h}>
              <h2>{h}</h2>
              <div className="mt-4 space-y-2">
                <div className="h-3 w-full rounded-full bg-muted" />
                <div className="h-3 w-5/6 rounded-full bg-muted" />
                <div className="h-3 w-2/3 rounded-full bg-muted" />
              </div>
            </div>
          ))}
        </Prose>
      </Section>
    </PageShell>
  )
}
