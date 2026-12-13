import Link from "next/link"
import { cn } from "cn"
import { WhyspaceLockup } from "@/components/brand/logo"
import { PAGE } from "@/components/story/layout"
import { FOOTER } from "@/lib/site"

/**
 * The footer's logo, links and line. On a painting (`onPaint`, the closing's pond) the links are ink, a little
 * lighter, since the muted gray goes thin on the water's color.
 */
export function FooterContent({ onPaint, className }: { onPaint?: boolean; className?: string }) {
  const quiet = onPaint ? "text-ink/70" : "text-muted-foreground"
  return (
    <>
      <div className={cn(PAGE, "grid gap-x-8 gap-y-10 py-16 sm:grid-cols-2 lg:grid-cols-6", className)}>
        <div>
          <WhyspaceLockup flat className="w-32" />
        </div>
        {FOOTER.map((group) => (
          <div key={group.label}>
            <p className="type-body font-medium">{group.label}</p>
            <ul className="mt-3 space-y-2">
              {group.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={cn("type-body hover:text-foreground", quiet)}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={cn(PAGE, "pb-10 type-body", quiet)}>© 2026 Whyspace</div>
    </>
  )
}

// The same two edges as the nav and every page's pictures (PAGE). A page that ends on the closing draws the footer
// inside its painting (ClosingStory), and this one steps aside (closing-pond.tsx).
export function SiteFooter() {
  return (
    <footer data-site-footer className="border-t bg-layer">
      <FooterContent />
    </footer>
  )
}
