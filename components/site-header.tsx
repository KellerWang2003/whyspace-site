import Link from "next/link"
import { WhyspaceLockup } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"

export const APP_URL = "https://app.whyspace.app"

const LINKS = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#pricing", label: "Pricing" },
]

export function SiteHeader() {
  return (
    <header className="mx-auto flex h-16 w-full max-w-6xl items-center gap-8 px-6">
      <Link href="/" aria-label="Whyspace home">
        <WhyspaceLockup flat className="w-32" />
      </Link>
      <nav className="hidden items-center gap-6 sm:flex">
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="type-body text-muted-foreground transition-colors hover:text-foreground"
          >
            {l.label}
          </a>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="outline" className="hidden sm:inline-flex" nativeButton={false} render={<a href={APP_URL} />}>
          Open Whyspace
        </Button>
        <Button nativeButton={false} render={<Link href="/download" />}>
          Download
        </Button>
      </div>
    </header>
  )
}
