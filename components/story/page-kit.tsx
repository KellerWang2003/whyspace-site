// What every page besides the homepage is built from, in the homepage's look: a first screen with the page's name,
// its line and a real picture of the app on the page's own color, cards that each show one thing with a real
// screen, a few questions, and the card that closes the page. Pictures of the app are real screenshots
// (public/app-shots), and Whyspace inside another AI tool is drawn the way the homepage draws it (tool-snippet.tsx).
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { CardWash, Wash, type WashColor } from "@/components/brand/paint"
import { Faq } from "@/components/ds/blocks"
import { Reveal } from "@/components/reveal"
import { Cta } from "@/components/story/cta"
import { Fit, type Near } from "@/components/story/fit"
import { PAGE } from "@/components/story/layout"
import { NavRoom } from "@/components/story/nav"
import { PaintedIcon, type Art } from "@/components/story/painted-icon"
import { DrawnScene, type SceneName } from "@/components/story/drawn"
import { ToolSnippet, type Snippet } from "@/components/story/tool-snippet"

// A page's color, as the pill that names it.
const PILL: Record<WashColor, [string, string]> = {
  leaf: ["bg-leaf-wash", "bg-leaf"],
  apricot: ["bg-apricot-wash", "bg-apricot"],
  sky: ["bg-sky-wash", "bg-sky"],
  rose: ["bg-rose-wash", "bg-rose"],
  lavender: ["bg-lavender-wash", "bg-lavender"],
}

export function PagePill({ color, className, children }: { color: WashColor; className?: string; children: React.ReactNode }) {
  const [wash, dot] = PILL[color]
  return (
    <p className={cn("flex w-fit items-center gap-2.5 rounded-full py-2 pr-5 pl-4 type-subhead font-medium", wash, className)}>
      <span aria-hidden className={cn("size-2 rounded-full", dot)} />
      {children}
    </p>
  )
}

// The same step down from the system's hero size as the homepage's headline.
export const HERO_SIZE = { "--text-hero": "clamp(2.75rem, 1.9rem + 2.6vw, 4.25rem)" } as React.CSSProperties

/** A page's first screen: its name, its line, the two buttons, then its picture (`children`), as wide as the page. */
// It clips its painted corner without becoming a scroll box (overflow-clip, not hidden), so a sticky header inside
// it, like the pricing table's, still sticks to the window.
export function PageHero({ color, name, title, line, buttons = true, children }: { color: WashColor; name: string; title: string; line?: string; buttons?: boolean; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-clip">
      <Wash color={color} corner="top-right" seed={name.length + 3} />
      <NavRoom />
      <div className="mx-auto max-w-5xl px-page pt-20 text-center sm:pt-28">
        <PagePill color={color} className="mx-auto">
          {name}
        </PagePill>
        <h1 className="mx-auto mt-6 max-w-4xl type-hero text-balance" style={HERO_SIZE}>
          {title}
        </h1>
        {line && <p className="mx-auto mt-7 max-w-2xl type-lead text-balance text-muted-foreground">{line}</p>}
        {buttons && <Cta className="mt-10" />}
      </div>
      {children && <div className={cn(PAGE, "mt-16 sm:mt-20")}>{children}</div>}
    </section>
  )
}

/** The ground a first picture sits on: the page's color, painted. */
export function Ground({ color, seed = 5, className, children }: { color: WashColor; seed?: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("relative isolate overflow-hidden rounded-card px-3 pt-10 pb-8 sm:px-12 sm:pt-16 sm:pb-16", className)}>
      <CardWash color={color} seed={seed} />
      {children}
    </div>
  )
}

/** A real screen that isn't a whole window (a dialog), at its own size, scaled to the width it's given. */
export function ScreenShot({ shot, w, h, alt, near, priority }: { shot: string; w: number; h: number; alt: string; near?: Near; priority?: boolean }) {
  return (
    <Fit width={w} height={h} near={near}>
      <div className="relative overflow-hidden rounded-card bg-paper" style={{ width: w, height: h }}>
        <Image src={`/app-shots/${shot}.webp`} alt={alt} width={w} height={h} unoptimized priority={priority} className="absolute inset-0 size-full" />
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-card border" />
      </div>
    </Fit>
  )
}

// A card's picture: a piece of a real screen (its size in the app's own pixels), Whyspace inside an AI tool, or a
// drawn scene of how it works (components/story/drawn.tsx). Cards draw instead of showing screenshots, and the
// page's first picture stays the real app (Keller, Dec 10).
export type Picture = { shot: string; w: number; h: number; alt: string } | { snippet: Snippet } | { scene: SceneName; alt: string }
export type CardData = { title: string; line: string; picture: Picture; color?: WashColor }

// Every card's picture is drawn in a box this size and scaled to the card. A piece that's 6:5 fills it; a
// narrower one (a column of the app) keeps its own scale and stands in the middle. Both rise from the card's
// bottom edge.
const BOX = { w: 672, h: 560 }

function CardPicture({ picture }: { picture: Picture }) {
  if ("scene" in picture)
    return (
      <Fit width={BOX.w} height={BOX.h}>
        <div role="img" aria-label={picture.alt} className="size-full">
          <DrawnScene scene={picture.scene} />
        </div>
      </Fit>
    )
  if ("snippet" in picture)
    return (
      <Fit width={BOX.w} height={BOX.h}>
        <div className="flex size-full items-center justify-center pb-10">
          <ToolSnippet {...picture.snippet} className="scale-135" />
        </div>
      </Fit>
    )
  const s = Math.min(BOX.w / picture.w, BOX.h / picture.h)
  return (
    <Fit width={BOX.w} height={BOX.h}>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 overflow-hidden rounded-t-window bg-paper" style={{ width: picture.w * s, height: picture.h * s }}>
        <Image src={`/app-shots/${picture.shot}.webp`} alt={picture.alt} width={picture.w} height={picture.h} unoptimized className="size-full" />
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-t-window border border-b-0" />
      </div>
    </Fit>
  )
}

// A wide card is two cards' worth: its words, a step bigger, fill the left half, and its picture the right half at
// the same size as every other card's.
function Card({ card, color, seed, wide }: { card: CardData; color: WashColor; seed: number; wide?: boolean }) {
  return (
    <div className={cn("relative isolate flex h-full flex-col overflow-hidden rounded-card", wide && "lg:grid lg:grid-cols-2 lg:gap-4")}>
      <CardWash color={card.color ?? color} seed={seed} />
      <div className={cn("px-7 pt-7 sm:px-9 sm:pt-9", wide && "lg:self-center lg:pb-9 lg:pl-14")}>
        <h3 className={cn("text-balance", wide ? "max-w-xl type-title lg:type-display-xl" : "max-w-md type-title")}>{card.title}</h3>
        <p className={cn("max-w-md font-normal text-balance text-muted-foreground", wide ? "mt-3 type-subhead lg:mt-5 lg:type-lead" : "mt-3 type-subhead")}>{card.line}</p>
      </div>
      <div className={cn("mt-auto px-7 pt-8 sm:px-9", wide && "lg:pt-9")}>
        <CardPicture picture={card.picture} />
      </div>
    </div>
  )
}

/** A page's cards, two across. With an odd number of them the first runs the whole width, its words beside its picture. */
export function Cards({ cards, color, title }: { cards: CardData[]; color: WashColor; title?: string }) {
  const odd = cards.length % 2 === 1
  return (
    <section className="py-section">
      <div className={PAGE}>
        {title && <h2 className="mb-14 max-w-2xl type-display-xl text-balance">{title}</h2>}
        <div className="grid gap-4 lg:grid-cols-2">
          {cards.map((c, i) => {
            const wide = odd && i === 0
            return (
              <Reveal key={c.title} order={wide ? 0 : (i + (odd ? 1 : 0)) % 2} className={cn(wide && "lg:col-span-2")}>
                <Card card={c} color={color} seed={i + 2} wide={wide} />
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/** A few questions, one open at a time. */
export function Questions({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="pb-section">
      <div className={cn(PAGE, "grid gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]")}>
        <h2 className="type-display-xl">Questions</h2>
        <Faq items={items} />
      </div>
    </section>
  )
}

// A quiet card that carries one small painting, like the homepage's last cards: its title, the painting, a line,
// and where it leads when it leads somewhere. A link to another site opens in a new tab.
export type PaintedCardData = { art: Art; title: string; line: string; href?: string; go?: string }

function PaintedCard({ card }: { card: PaintedCardData }) {
  const body = (
    <>
      <p className="type-title text-balance">{card.title}</p>
      <PaintedIcon
        art={card.art}
        className={cn("mx-auto my-8", card.href && "transition-transform duration-500 ease-settle group-hover:scale-110 group-hover:-rotate-3 motion-reduce:group-hover:transform-none")}
      />
      <p className="type-subhead font-normal text-muted-foreground">{card.line}</p>
      {card.href && (
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 type-body font-medium">
          {card.go ?? "Learn more"}
          <ArrowRight strokeWidth={1.5} className="size-4 transition-transform duration-200 ease-settle group-hover:translate-x-1" />
        </span>
      )}
    </>
  )
  const look = "flex h-full flex-col rounded-card bg-paper p-7"
  if (!card.href) return <div className={look}>{body}</div>
  const lift = "group transition-transform duration-300 ease-settle hover:-translate-y-1 motion-reduce:hover:translate-y-0"
  if (card.href.startsWith("http"))
    return (
      <a href={card.href} target="_blank" rel="noopener noreferrer" className={cn(look, lift)}>
        {body}
      </a>
    )
  return (
    <Link href={card.href} className={cn(look, lift)}>
      {body}
    </Link>
  )
}

/** Cards that each carry one small painting, three across on the gray layer. */
export function PaintedCards({ cards, title }: { cards: PaintedCardData[]; title?: string }) {
  return (
    <section className="bg-layer py-section">
      <div className={PAGE}>
        {title && <h2 className="mb-14 max-w-2xl type-display-xl text-balance">{title}</h2>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} order={i % 3}>
              <PaintedCard card={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/** A heading on the left and what it says on the right, as reading text. */
export function Words({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="py-section">
      <div className={cn(PAGE, "grid gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]")}>
        <h2 className="type-display-xl text-balance">{title}</h2>
        <div className="flex max-w-3xl flex-col gap-6 type-lead text-pretty [&_a]:underline [&_a]:underline-offset-4">{children}</div>
      </div>
    </section>
  )
}
