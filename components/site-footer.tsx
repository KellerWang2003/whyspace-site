import Link from "next/link"

const LINKS = [
  { href: "/help/connect", label: "Connect AI tools" },
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
]

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-6 py-8 type-body text-muted-foreground">
        <span>© 2026 Whyspace</span>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 sm:ml-auto">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
