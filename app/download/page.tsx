import type { Metadata } from "next"
import { cn } from "cn"
import { CardWash, Wash, type WashColor } from "@/components/brand/paint"
import { DesktopDownload } from "@/components/download/desktop-download"
import { DesktopScene, NoticePicture, PillPicture, ShortcutPicture } from "@/components/download/desktop-scene"
import { Reveal } from "@/components/reveal"
import { PAGE } from "@/components/story/layout"
import { NavRoom, StoryNav } from "@/components/story/nav"
import { HERO_SIZE, PagePill, Questions } from "@/components/story/page-kit"

export const metadata: Metadata = { title: "Download · Whyspace" }

// The desktop app's page (Keller, Dec 6, like Notion's): the title and the download for the visitor's computer on
// the left, a picture of the overlay beside an AI chat on the right, then three cards on what only the desktop app
// does. In the other pages' look since Dec 7: the pictures of Whyspace are real screenshots of the app.

const CARDS: { title: string; line: string; color: WashColor; picture: React.ReactNode }[] = [
  {
    title: "It floats over your AI tools.",
    line: "Rest the pointer on the pill at your screen’s edge, and your project opens beside it.",
    color: "sky",
    picture: <PillPicture />,
  },
  {
    title: "It stops you before a clash.",
    line: "When a decision goes against your team’s, its card opens on its own, or a notification comes.",
    color: "lavender",
    picture: <NoticePicture />,
  },
  {
    title: "It’s one shortcut away.",
    line: "Open it or put it away from any app, without leaving what you’re doing.",
    color: "apricot",
    picture: <ShortcutPicture />,
  },
]

const QUESTIONS = [
  { q: "Do I need the desktop app?", a: "No. Whyspace also works in your browser at app.whyspace.app. The desktop app adds the pill and the card over your other apps." },
  { q: "Which Macs does it run on?", a: "Macs with Apple silicon or Intel. It’s one download for both." },
  { q: "Is there a Windows version?", a: "Not yet. It’s coming soon." },
  { q: "How does it stay up to date?", a: "It downloads each new version in the background. Your account menu says when one is ready, and a restart puts it in place." },
]

export default function DownloadPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <section className="relative isolate overflow-clip">
          <Wash color="sky" corner="top-left" seed={11} />
          <NavRoom />
          <div className={cn(PAGE, "grid items-center gap-x-16 gap-y-14 pt-16 sm:pt-24 lg:grid-cols-12")}>
            <div className="lg:col-span-5">
              <PagePill color="sky">Desktop app</PagePill>
              <h1 className="mt-6 type-hero text-balance" style={HERO_SIZE}>
                Keep Whyspace beside every app you use.
              </h1>
              <p className="mt-7 max-w-xl type-lead text-balance text-muted-foreground">The desktop app sits on the edge of your screen and opens beside whatever you’re working in.</p>
              <DesktopDownload className="mt-10" />
            </div>
            <div className="lg:col-span-7">
              <DesktopScene />
            </div>
          </div>
        </section>
        <section className="py-section">
          <div className={cn(PAGE, "grid gap-4 lg:grid-cols-3")}>
            {CARDS.map((c, i) => (
              <Reveal key={c.title} order={i}>
                <div className="relative isolate flex h-full flex-col overflow-hidden rounded-card">
                  <CardWash color={c.color} seed={i + 4} />
                  <div className="px-7 pt-7 sm:px-9 sm:pt-9">
                    <h2 className="max-w-md type-title text-balance">{c.title}</h2>
                    <p className="mt-3 max-w-md type-subhead text-balance text-muted-foreground">{c.line}</p>
                  </div>
                  <div className="mt-auto px-7 pt-8 sm:px-9">{c.picture}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
        <Questions items={QUESTIONS} />
      </main>
    </>
  )
}
