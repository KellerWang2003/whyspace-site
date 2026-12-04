import Link from "next/link"
import { WhyspaceLockup } from "@/components/brand/logo"
import { FOOTER } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t bg-layer">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-1">
          <WhyspaceLockup flat className="w-32" />
        </div>
        {FOOTER.map((group) => (
          <div key={group.label}>
            <p className="type-body font-medium">{group.label}</p>
            <ul className="mt-3 space-y-2">
              {group.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="type-body text-muted-foreground hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto w-full max-w-6xl px-6 pb-10 type-body text-muted-foreground">© 2026 Whyspace</div>
    </footer>
  )
}
