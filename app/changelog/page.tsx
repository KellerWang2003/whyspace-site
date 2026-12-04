import type { Metadata } from "next"
import { PageHero, PageShell, Section, Visual } from "@/components/mid"

export const metadata: Metadata = { title: "Changelog · Whyspace" }

const ENTRIES = [
  { date: "December 4, 2026", title: "A new logo", line: "Whyspace has a new painted w, in the app and on this site." },
  { date: "December 3, 2026", title: "The why is optional", line: "Nothing asks you for a why anymore. Add one under Why in the decision window when you want to." },
  { date: "December 2, 2026", title: "Bobbin logs decisions from chats", line: "Mention @Bobbin in a chat, and what was decided is logged in your name." },
  { date: "December 2, 2026", title: "Meet Bobbin", line: "Your AI teammate has a new name." },
  { date: "November 24, 2026", title: "Bobbin answers in chats", line: "Your Bobbin can answer teammates' questions from your decisions, or draft your reply." },
]

export default function ChangelogPage() {
  return (
    <PageShell>
      <PageHero title="What's new" />
      <Section className="mx-auto max-w-3xl space-y-16 pt-0">
        {ENTRIES.map((e) => (
          <article key={e.title} className="grid gap-4 sm:grid-cols-4">
            <p className="type-body text-muted-foreground">{e.date}</p>
            <div className="sm:col-span-3">
              <h2 className="type-title">{e.title}</h2>
              <p className="mt-2 type-prose text-muted-foreground">{e.line}</p>
              <Visual className="mt-6" label="Screenshot of the change" />
            </div>
          </article>
        ))}
      </Section>
    </PageShell>
  )
}
