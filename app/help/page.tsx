import type { Metadata } from "next"
import Link from "next/link"
import { Search } from "lucide-react"
import { PageHero, PageShell, Section } from "@/components/mid"

export const metadata: Metadata = { title: "Help center · Whyspace" }

const TOPICS = [
  { title: "Getting started", articles: ["Join your team", "Your first project", "Invite a teammate"] },
  { title: "AI tools", articles: ["Connect Claude", "Connect ChatGPT", "Connect another AI tool", "Disconnect a tool"] },
  { title: "Bobbin", articles: ["What your Bobbin does", "Choose how your Bobbin replies", "Log decisions with @Bobbin"] },
  { title: "Decisions", articles: ["Log a decision", "Settle a clash", "Bring back an older version"] },
  { title: "Projects", articles: ["Threads and knots", "Context docs", "Archive a project"] },
  { title: "Account", articles: ["Change your photo", "Sign out", "Leave a workspace"] },
]

export default function HelpPage() {
  return (
    <PageShell>
      <PageHero title="How can we help?">
        <div className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-lg border bg-background px-4 py-3">
          <Search strokeWidth={1.5} className="size-4 text-muted-foreground" />
          <input placeholder="Search help" className="flex-1 bg-transparent type-prose outline-none" />
        </div>
      </PageHero>
      <Section className="grid gap-4 pt-0 sm:grid-cols-2 lg:grid-cols-3">
        {TOPICS.map((t) => (
          <div key={t.title} className="rounded-xl border p-6">
            <p className="type-prose font-medium">{t.title}</p>
            <ul className="mt-4 space-y-2">
              {t.articles.map((a) => (
                <li key={a}>
                  <Link href="/help" className="type-body text-muted-foreground hover:text-foreground hover:underline">
                    {a}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>
    </PageShell>
  )
}
