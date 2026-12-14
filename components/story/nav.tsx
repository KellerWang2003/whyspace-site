"use client"
// The site's top nav: a bar across the top of the window (Keller, Dec 7: back from the floating bar he picked on
// Dec 6) that opens downward into a drawer of pictures instead of a list of words. It lies OVER the page: the page
// starts at the very top under it, and the drawer never pushes anything down. Every page uses it, with NavRoom at
// the top of its first section; components/site-header.tsx is the mid-fi bar, still shown on the design system page.
import Image from "next/image"
import Link from "next/link"
import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react"
import { cn } from "cn"
import { CardWash, type WashColor } from "@/components/brand/paint"
import { WhyspaceIcon, WhyspaceLockup } from "@/components/brand/logo"
import { AccountButtons, AccountMenuLink } from "@/components/account-buttons"
import { ToolMark } from "@/components/tool-mark"
import { TOOL_MARKS } from "@/lib/tool-marks"
import { SHOT_H, SHOT_W } from "@/components/story/app-shot"
import { PAGE } from "@/components/story/layout"
import { PaintedIcon, type Art } from "@/components/story/painted-icon"
import { NAV, type NavGroup, type NavLink } from "@/lib/site"

const isGroup = (item: NavGroup | NavLink): item is NavGroup => "links" in item
const GROUPS = NAV.filter(isGroup)
const MENU = "menu"

// What each tile shows. Pictures of the app are pieces of the same real screenshots as the page.
const LIFT = "transition-transform duration-500 ease-settle motion-reduce:transition-none"

/** A piece of a real screenshot, peeking in from the tile's top left corner and running off its other edges.
    x, y: where the piece starts, in the screenshot's own units; s: how big it draws. */
function Peek({ src, w = SHOT_W, h = SHOT_H, x, y, s }: { src: string; w?: number; h?: number; x: number; y: number; s: number }) {
  return (
    <span
      className={cn("absolute top-5 left-5 overflow-hidden rounded-md border bg-paper group-hover/tile:-translate-y-1.5", LIFT)}
      style={{ width: (w - x) * s, height: (h - y) * s }}
    >
      <Image src={src} alt="" width={w} height={h} unoptimized className="absolute max-w-none" style={{ width: w * s, height: h * s, left: -x * s, top: -y * s }} />
    </span>
  )
}

const Middle = ({ children }: { children: ReactNode }) => <span className="absolute inset-0 flex items-center justify-center">{children}</span>

function Marks({ row }: { row?: boolean }) {
  return (
    <Middle>
      <span className={cn("flex justify-center gap-2", row ? "flex-nowrap" : "w-52 flex-wrap")}>
        {TOOL_MARKS.map((m, i) => (
          <span
            key={m.name}
            className={cn("flex size-11 items-center justify-center rounded-md border bg-paper group-hover/tile:-translate-y-1", LIFT)}
            style={{ transitionDelay: `${i * 30}ms` }}
          >
            <ToolMark name={m.name} className="size-5" />
          </span>
        ))}
      </span>
    </Middle>
  )
}

const Paint = ({ art }: { art: Art }) => (
  <Middle>
    <PaintedIcon art={art} className={cn("scale-75 group-hover/tile:scale-85 group-hover/tile:-rotate-3", LIFT)} />
  </Middle>
)

const ART: Record<string, { color: WashColor; picture: ReactNode }> = {
  "/bobbin": {
    color: "lavender",
    picture: (
      <Middle>
        <Image src="/app-shots/bobbin-face.webp" alt="" width={80} height={80} unoptimized className={cn("size-16 group-hover/tile:scale-110 group-hover/tile:-rotate-12", LIFT)} />
      </Middle>
    ),
  },
  "/projects": { color: "apricot", picture: <Peek src="/app-shots/board.webp" x={232} y={48} s={0.6} /> },
  "/decisions": { color: "sky", picture: <Peek src="/app-shots/decisions.webp" x={400} y={118} s={0.58} /> },
  "/ai-tools": { color: "rose", picture: <Marks /> },
  "/download": {
    color: "leaf",
    picture: (
      <Middle>
        <WhyspaceIcon className={cn("size-16 group-hover/tile:-translate-y-1.5", LIFT)} />
      </Middle>
    ),
  },
  "/for/product-teams": { color: "sky", picture: <Paint art="docs" /> },
  "/for/design-teams": { color: "rose", picture: <Paint art="overlay" /> },
  "/for/remote-teams": { color: "apricot", picture: <Paint art="who" /> },
}

function Tile({ link, picture, className }: { link: NavLink; picture?: { color: WashColor; picture: ReactNode }; className?: string }) {
  const art = picture ?? ART[link.href]
  return (
    <Link href={link.href} className={cn("group/tile flex flex-col gap-3 rounded-card p-2 transition-colors hover:bg-muted focus-ring", className)}>
      <span className="relative isolate block h-36 overflow-hidden rounded-window">
        <CardWash color={art?.color ?? "leaf"} seed={link.href.length} />
        {art?.picture}
      </span>
      <span className="px-2 pb-1 type-heading">{link.label}</span>
    </Link>
  )
}

function Panel({ group }: { group: NavGroup }) {
  if (group.label === "Resources")
    return (
      <div className="grid grid-cols-5 gap-3">
        <ul className="col-span-2 flex flex-col justify-center px-4">
          {group.links.map((l) => (
            <li key={l.href} className="border-b last:border-b-0">
              <Link href={l.href} className="group/row flex items-center justify-between py-3 type-heading focus-ring">
                {l.label}
                <ArrowRight
                  strokeWidth={1.5}
                  className="size-4 -translate-x-1 text-muted-foreground opacity-0 transition duration-300 ease-settle group-hover/row:translate-x-0 group-hover/row:opacity-100"
                />
              </Link>
            </li>
          ))}
        </ul>
        <Tile link={{ href: "/ai-tools", label: "Works with your AI tools" }} picture={{ color: "sky", picture: <Marks row /> }} className="col-span-3" />
      </div>
    )
  return (
    <div className={cn("grid gap-3", group.links.length > 3 ? "grid-cols-5" : "grid-cols-3")}>
      {group.links.map((l) => (
        <Tile key={l.href} link={l} />
      ))}
    </div>
  )
}

// The phone's menu: the same links, as words.
function MenuPanel() {
  return (
    <div className="max-h-96 overflow-y-auto py-1">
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
      <Link href="/demo" className="block rounded-md px-3 py-2 type-body hover:bg-muted">
        Request a demo
      </Link>
      <AccountMenuLink />
    </div>
  )
}

/** Opens downward from nothing, and keeps showing the last menu while it closes. Every menu draws at the same
    height, so moving between them only swaps the pictures. Panels mount on first open so closed nav tiles don't
    paint washes, decode screenshots or prefetch links during initial page load. */
function Drawer({ id, open, shown, className }: { id: string; open: boolean; shown: string | null; className?: string }) {
  return (
    <div
      id={id}
      inert={!open}
      className={cn("grid transition-[grid-template-rows] duration-500 ease-settle motion-reduce:transition-none", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
    >
      <div className="min-h-0 overflow-hidden">
        {shown !== null && (
          <div className={cn("grid", className)}>
            {GROUPS.map((g) => (
              <div
                key={g.label}
                inert={shown !== g.label}
                className={cn(
                  "col-start-1 row-start-1 transition-[opacity,translate] duration-300 ease-settle max-lg:hidden motion-reduce:transition-none",
                  shown === g.label ? "opacity-100" : "pointer-events-none translate-y-1 opacity-0",
                )}
              >
                <Panel group={g} />
              </div>
            ))}
            <div inert={shown !== MENU} className={cn("col-start-1 row-start-1 lg:hidden", shown !== MENU && "hidden")}>
              <MenuPanel />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/** The bar's height, at the top of a page's first section: the section's ground runs up under the bar, and its
    words start below it. */
export function NavRoom() {
  return <div aria-hidden className="h-16 shrink-0" />
}

export function StoryNav({ clear }: { clear?: boolean }) {
  const [open, setOpen] = useState<string | null>(null)
  // `clear`: the bar is see-through while the page is at its top, over the homepage's painted sky (Keller, Dec 13),
  // and turns back to paper as soon as the page scrolls or a menu opens.
  const [atTop, setAtTop] = useState(true)
  const [shown, setShown] = useState<string | null>(null)
  const timer = useRef(0)
  const tap = useRef(false)
  const root = useRef<HTMLElement>(null)
  const id = useId()
  const drawer = `${id}-drawer`

  const show = (g: string | null) => {
    clearTimeout(timer.current)
    setOpen(g)
    if (g) setShown(g)
  }

  // Esc closes and goes back to the menu's button; a click anywhere else closes.
  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(null)
      root.current?.querySelector<HTMLElement>(`[data-opens="${open}"]`)?.focus()
    }
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(null)
    }
    addEventListener("keydown", key)
    addEventListener("pointerdown", away)
    return () => {
      removeEventListener("keydown", key)
      removeEventListener("pointerdown", away)
    }
  }, [open])
  useEffect(() => () => clearTimeout(timer.current), [])
  // The bar slides away while you scroll down the page and comes back the moment you scroll up (Keller, Dec 13),
  // like most sites, but only once you're past the hero (`data-hero`, or the first screen on a page without one).
  // It always shows over the hero, while a menu is open, and while something in it has focus.
  const [away, setAway] = useState(false)
  useEffect(() => {
    let last = scrollY
    const hero = document.querySelector("[data-hero]")
    const look = () => {
      const y = scrollY
      const dy = y - last
      if (Math.abs(dy) < 6) return
      last = y
      const past = hero ? hero.getBoundingClientRect().bottom <= 0 : y > innerHeight
      setAway(dy > 0 && past)
    }
    addEventListener("scroll", look, { passive: true })
    return () => removeEventListener("scroll", look)
  }, [])
  const hidden = away && !open
  useEffect(() => {
    if (!clear) return
    const look = () => setAtTop(scrollY < 8)
    look()
    addEventListener("scroll", look, { passive: true })
    return () => removeEventListener("scroll", look)
  }, [clear])

  // A mouse opens a menu by resting on its button (data-opens) and closes it by resting on anything else in the
  // bar or leaving; touch and keys open it with a tap or Enter.
  const hover = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") show(e.currentTarget.dataset.opens ?? null)
  }
  const box = {
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") clearTimeout(timer.current)
    },
    onPointerLeave: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return
      clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setOpen(null), 180)
    },
    onBlur: (e: React.FocusEvent) => {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(null)
    },
  }

  const logo = (
    <Link href="/" aria-label="Whyspace home" onPointerEnter={hover} className="shrink-0 rounded-md focus-ring">
      <WhyspaceLockup flat className="w-32" />
    </Link>
  )
  const links = NAV.map((item) =>
    isGroup(item) ? (
      <button
        key={item.label}
        type="button"
        data-opens={item.label}
        aria-expanded={open === item.label}
        aria-controls={drawer}
        onPointerEnter={hover}
        onPointerDown={(e) => (tap.current = e.pointerType !== "mouse")}
        onClick={(e) => {
          const toggle = e.detail === 0 || tap.current
          tap.current = false
          show(open === item.label && toggle ? null : item.label)
        }}
        className={cn(
          "flex items-center gap-1 rounded-full px-3.5 py-2 type-body transition-colors focus-ring",
          open === item.label ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
        )}
      >
        {item.label}
        <ChevronDown strokeWidth={1.5} className={cn("size-3.5 transition-transform duration-300 ease-settle", open === item.label && "rotate-180")} />
      </button>
    ) : (
      <Link
        key={item.href}
        href={item.href}
        onPointerEnter={hover}
        className="rounded-full px-3.5 py-2 type-body text-muted-foreground transition-colors hover:text-foreground focus-ring"
      >
        {item.label}
      </Link>
    ),
  )
  const menuButton = (
    <button
      type="button"
      data-opens={MENU}
      aria-expanded={open === MENU}
      aria-controls={drawer}
      aria-label="Menu"
      onClick={() => show(open === MENU ? null : MENU)}
      className="flex size-9 items-center justify-center rounded-md hover:bg-muted focus-ring lg:hidden"
    >
      {open === MENU ? <X strokeWidth={1.5} className="size-5" /> : <Menu strokeWidth={1.5} className="size-5" />}
    </button>
  )
  const end = (
    <div className="ml-auto flex items-center gap-2" onPointerEnter={hover}>
      <AccountButtons onPaint={!!clear && atTop && !open} />
      {menuButton}
    </div>
  )

  return (
    // The bar lies over the page and takes no room in it (Keller, Dec 6): every page starts at the very top, under
    // the bar, with NavRoom keeping its words clear of it, and a menu opens over the page.
    <header
      ref={root}
      className={cn("fixed inset-x-0 top-0 z-40 transition-transform duration-300 ease-settle motion-reduce:transition-none", hidden && "-translate-y-full focus-within:translate-y-0")}
    >
      <div
        {...box}
        className={cn(
          "border-b transition-colors",
          open ? "bg-paper" : clear && atTop ? "border-transparent bg-transparent" : "bg-paper/85 backdrop-blur-xl",
        )}
      >
        <div className={cn(PAGE, "flex h-16 items-center gap-6")}>
          {logo}
          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {links}
          </nav>
          {end}
        </div>
        <Drawer id={drawer} open={!!open} shown={shown} className={cn(PAGE, "pb-6")} />
      </div>
    </header>
  )
}
