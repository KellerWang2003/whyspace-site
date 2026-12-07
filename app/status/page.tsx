import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { PAGE } from "@/components/story/layout"
import { StoryNav } from "@/components/story/nav"
import { PageHero } from "@/components/story/page-kit"
import { FACTS } from "@/lib/facts"

export const metadata: Metadata = { title: "Status · Whyspace" }

// Whyspace has no status page of its own, and this page doesn't pretend to be one: it links to the status page of
// each service Whyspace runs on (the companies on the subprocessors page), checked Dec 7, 2026.
const SERVICES = [
  { name: "Supabase", what: "The database, sign-in and Whyspace’s server functions", href: "https://status.supabase.com" },
  { name: "Vercel", what: "This website, the web app and the AI tool connector", href: "https://www.vercel-status.com" },
  { name: "Anthropic", what: "Claude, which runs your Bobbin and clash checks", href: "https://status.claude.com" },
  { name: "Resend", what: "Whyspace’s emails, such as invites", href: "https://resend.com/status" },
]

export default function StatusPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col pb-section">
        <PageHero
          color="sky"
          name="Status"
          title="Something not working?"
          line="Whyspace doesn’t have a status page of its own yet. If one of these services is down, parts of Whyspace may be too."
          buttons={false}
        />
        <div className={PAGE}>
          <Reveal className="mx-auto mt-16 max-w-3xl sm:mt-20">
            <ul className="flex flex-col gap-1 rounded-card bg-layer p-2">
              {SERVICES.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl bg-paper px-6 py-5 transition-colors hover:bg-paper/70"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block type-heading">{s.name}</span>
                      <span className="mt-1 block type-body text-muted-foreground">{s.what}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5 type-body font-medium">
                      <span className="max-sm:sr-only">Its status</span>
                      <ArrowUpRight strokeWidth={1.5} className="size-4 transition-transform duration-200 ease-settle group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center type-subhead text-muted-foreground">
              Still stuck? Write to{" "}
              <Link href="/support" className="text-foreground underline underline-offset-4">
                {FACTS.email ?? "support"}
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </main>
    </>
  )
}
