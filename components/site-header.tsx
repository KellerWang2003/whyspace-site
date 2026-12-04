import Link from "next/link"
import { ChevronDown, Menu } from "lucide-react"
import { WhyspaceLockup } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"
import { APP_URL, NAV, type NavGroup, type NavLink } from "@/lib/site"

export { APP_URL }

const isGroup = (item: NavGroup | NavLink): item is NavGroup => "links" in item

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-8 px-6">
        <Link href="/" aria-label="Whyspace home">
          <WhyspaceLockup flat className="w-32" />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) =>
            isGroup(item) ? (
              <div key={item.label} className="group relative">
                <button className="flex items-center gap-1 rounded-md px-3 py-2 type-body text-muted-foreground transition-colors group-focus-within:text-foreground hover:text-foreground">
                  {item.label}
                  <ChevronDown strokeWidth={1.5} className="size-3.5" />
                </button>
                <div className="invisible absolute top-full left-0 pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="min-w-56 rounded-lg border bg-popover p-2">
                    {item.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="block rounded-md px-3 py-2 type-body hover:bg-muted">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 type-body text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <a href={APP_URL} className="hidden px-2 type-body text-muted-foreground hover:text-foreground md:block">
            Sign in
          </a>
          <Button variant="outline" className="hidden sm:inline-flex" nativeButton={false} render={<Link href="/demo" />}>
            Request a demo
          </Button>
          <Button nativeButton={false} render={<Link href="/invite" />}>
            Request an invite
          </Button>
          <details className="group relative lg:hidden">
            <summary className="flex size-9 cursor-pointer list-none items-center justify-center rounded-md hover:bg-muted [&::-webkit-details-marker]:hidden">
              <Menu strokeWidth={1.5} className="size-5" />
              <span className="sr-only">Menu</span>
            </summary>
            <div className="absolute top-full right-0 mt-2 max-h-96 w-72 overflow-y-auto rounded-lg border bg-popover p-3">
              {NAV.map((item) =>
                isGroup(item) ? (
                  <div key={item.label} className="py-2">
                    <p className="px-3 pb-1 type-body text-muted-foreground">{item.label}</p>
                    {item.links.map((l) => (
                      <Link key={l.href} href={l.href} className="block rounded-md px-3 py-2 type-body hover:bg-muted">
                        {l.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link key={item.href} href={item.href} className="block rounded-md px-3 py-2 type-body hover:bg-muted">
                    {item.label}
                  </Link>
                ),
              )}
              <a href={APP_URL} className="block rounded-md px-3 py-2 type-body hover:bg-muted">
                Sign in
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
