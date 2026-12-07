import Link from "next/link"
import { cn } from "cn"
import { WhyspaceLockup } from "@/components/brand/logo"
import { PAGE } from "@/components/story/layout"
import { FOOTER } from "@/lib/site"

// The same two edges as the nav and every page's pictures (PAGE).
export function SiteFooter() {
  return (
    <footer className="border-t bg-layer">
      <div className={cn(PAGE, "grid gap-x-8 gap-y-10 py-16 sm:grid-cols-2 lg:grid-cols-6")}>
        <div>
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
      <div className={cn(PAGE, "pb-10 type-body text-muted-foreground")}>© 2026 Whyspace</div>
    </footer>
  )
}
