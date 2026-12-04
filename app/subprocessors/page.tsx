import type { Metadata } from "next"
import { PageHero, PageShell, Section } from "@/components/mid"

export const metadata: Metadata = { title: "Subprocessors · Whyspace" }

const ROWS = [
  ["Supabase", "Database, sign-in, file storage and server functions"],
  ["Vercel", "Hosting for the website, the web app and the AI tool connector"],
  ["Anthropic", "Claude, which powers Bobbin and clash checks"],
  ["Resend", "Emails such as invites"],
]

export default function SubprocessorsPage() {
  return (
    <PageShell>
      <PageHero title="Subprocessors" />
      <Section className="mx-auto max-w-3xl pt-0">
        <div className="overflow-hidden rounded-xl border">
          <table className="w-full type-body">
            <thead>
              <tr className="border-b bg-muted text-left">
                <th className="p-4 font-medium">Company</th>
                <th className="p-4 font-medium">What it does for Whyspace</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {ROWS.map(([name, what]) => (
                <tr key={name}>
                  <td className="p-4">{name}</td>
                  <td className="p-4 text-muted-foreground">{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </PageShell>
  )
}
