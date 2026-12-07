import type { Metadata } from "next"
import Link from "next/link"
import { Email, mailto } from "@/components/fact"
import { NavRoom, StoryNav } from "@/components/story/nav"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Support · Whyspace" }

// Where people reach us. AI tool directories ask for this page, and for security issues to have a
// way in. Every email row writes to the one contact address (lib/facts.ts).
const ROWS: { label: string; action: string; subject?: string; href?: string; primary?: boolean }[] = [
  { label: "Ask a question or report a problem", action: "Email us", subject: "Support", primary: true },
  { label: "Connect an AI tool", action: "Open the guide", href: "/help/connect" },
  { label: "Report a security problem", action: "Email us", subject: "Security" },
  { label: "Get a copy of your data or delete your account", action: "Email us", subject: "My data" },
]

export default function SupportPage() {
  return (
    <>
      <StoryNav />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6 pt-24 pb-32">
        <NavRoom />
        <h1 className="type-display text-balance">Support</h1>
        <ul className="mt-10 divide-y rounded-lg border">
          {ROWS.map((row) => {
            const variant = row.primary ? "default" : "outline"
            const href = row.href ?? mailto(row.subject)
            return (
              <li key={row.label} className="flex items-center justify-between gap-4 px-5 py-4">
                <span className="type-prose">{row.label}</span>
                {row.href ? (
                  <Button variant={variant} nativeButton={false} render={<Link href={row.href} />}>
                    {row.action}
                  </Button>
                ) : href ? (
                  <Button variant={variant} nativeButton={false} render={<a href={href} />}>
                    {row.action}
                  </Button>
                ) : (
                  <Button variant={variant} disabled>
                    {row.action}
                  </Button>
                )}
              </li>
            )
          })}
        </ul>
        <p className="mt-6 type-body text-muted-foreground">
          Every email goes to <Email />.
        </p>
      </main>
    </>
  )
}
