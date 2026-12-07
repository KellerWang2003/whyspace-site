import type { Metadata } from "next"
import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { PAGE } from "@/components/story/layout"
import { StoryNav } from "@/components/story/nav"
import { PageHero } from "@/components/story/page-kit"
import { UPDATED } from "@/lib/facts"

export const metadata: Metadata = { title: "Subprocessors · Whyspace" }

// The companies that run Whyspace for us: the same list, in the same words, as the privacy policy's "Who we
// share it with" (app/privacy/page.tsx). Change the two together.
const ROWS: [string, string][] = [
  ["Supabase", "Database, sign-in, file storage and server functions, in the United States"],
  ["Vercel", "Hosting for this website, the web app and the AI tool connector, and web analytics"],
  ["Anthropic", "Claude, which powers your Bobbin and Whyspace's other AI features. Its terms don't let it train models on what we send"],
  ["Resend", "Sends Whyspace's emails, such as invites"],
  ["GitHub", "Only if you connect it: signs you in to GitHub and sends activity from the public repos you link"],
  ["Granola", "Only if you connect it: signs you in to Granola and sends the meetings your Bobbin reads"],
]

export default function SubprocessorsPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col pb-section">
        <PageHero
          color="lavender"
          name="Subprocessors"
          title="The companies that run Whyspace for us."
          line="Each one handles your data only to provide its service to us."
          buttons={false}
        />
        <div className={PAGE}>
          <Reveal className="mx-auto mt-16 max-w-4xl sm:mt-20">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Subprocessors and what each does for Whyspace</caption>
              <thead>
                <tr className="border-b">
                  <th scope="col" className="w-1/4 pb-4 type-body font-medium text-muted-foreground">
                    Company
                  </th>
                  <th scope="col" className="pb-4 type-body font-medium text-muted-foreground">
                    What it does for Whyspace
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([name, what]) => (
                  <tr key={name} className="border-b align-top">
                    <th scope="row" className="py-6 pr-6 type-heading font-normal">
                      {name}
                    </th>
                    <td className="py-6 type-subhead text-muted-foreground">{what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-8 type-body text-muted-foreground">
              Last updated {UPDATED}. The{" "}
              <Link href="/privacy" className="text-foreground underline underline-offset-4">
                privacy policy
              </Link>{" "}
              says what each one receives.
            </p>
          </Reveal>
        </div>
      </main>
    </>
  )
}
