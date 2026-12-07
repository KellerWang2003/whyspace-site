"use client"
// The design system page's list of parts, like the app's Components screen (#/dev): grouped, and the part
// you're reading is marked as you scroll.
import { useEffect, useState, type MouseEvent } from "react"
import { cn } from "cn"

export type NavGroup = { group: string; parts: { id: string; label: string }[] }

export function DsNav({ groups, className }: { groups: NavGroup[]; className?: string }) {
  const ids = groups.flatMap((g) => g.parts.map((p) => p.id))
  const [current, setCurrent] = useState(ids[0])
  useEffect(() => {
    const inView = new Map<string, boolean>()
    // The part whose top has passed the upper quarter of the window.
    const watch = new IntersectionObserver(
      (entries) => {
        for (const e of entries) inView.set(e.target.id, e.isIntersecting)
        const top = ids.findLast((id) => inView.get(id))
        if (top) setCurrent(top)
      },
      { rootMargin: "0px 0px -75% 0px" },
    )
    for (const id of ids) {
      const s = document.getElementById(id)
      if (s) watch.observe(s)
    }
    return () => watch.disconnect()
    // The parts never change while the page is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    document.getElementById(id)?.scrollIntoView({ behavior: still ? "auto" : "smooth" })
    history.replaceState(null, "", `#${id}`)
  }

  return (
    <nav aria-label="Design system" className={className}>
      {groups.map((g) => (
        <div key={g.group} className="flex flex-col gap-1">
          <h2 className="mb-1 type-label text-muted-foreground">{g.group}</h2>
          <ul className="flex flex-col">
            {g.parts.map((p) => (
              <li key={p.id}>
                <a
                  href={`#${p.id}`}
                  onClick={(e) => go(e, p.id)}
                  aria-current={current === p.id ? "location" : undefined}
                  className={cn(
                    "flex items-center rounded-sm py-1 type-body whitespace-nowrap transition-colors hover:text-foreground",
                    current === p.id ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
