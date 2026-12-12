import { cn } from "cn"
import { CardWash, type WashColor } from "@/components/brand/paint"
import { NoticePicture, PillPicture, ShortcutPicture } from "@/components/download/desktop-scene"
import { Reveal } from "@/components/reveal"
import { PAGE } from "@/components/story/layout"

// What only the desktop app does, as three painted cards under the download page's first screen, and the page's
// questions.

const CARDS: { title: string; line: string; color: WashColor; picture: React.ReactNode }[] = [
  {
    title: "It floats over your AI tools.",
    line: "Point at the pill on your screen’s edge, and your project opens beside it.",
    color: "sky",
    picture: <PillPicture />,
  },
  {
    title: "It stops you before a clash.",
    line: "When a decision goes against your team’s, it tells you right away.",
    color: "lavender",
    picture: <NoticePicture />,
  },
  {
    title: "It’s one shortcut away.",
    line: "Open it from any app with ⌘⇧Y.",
    color: "apricot",
    picture: <ShortcutPicture />,
  },
]

export const DOWNLOAD_QUESTIONS = [
  { q: "Do I need the desktop app?", a: "No. Whyspace also works in your browser at app.whyspace.app. The desktop app adds the pill over your other apps." },
  { q: "Which Macs does it run on?", a: "Macs with Apple silicon or Intel. It’s one download for both." },
  { q: "Is there a Windows version?", a: "Not yet. It’s coming soon." },
  { q: "How does it stay up to date?", a: "It updates in the background. Restart when your account menu says a new version is ready." },
]

export function DownloadCards() {
  return (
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
  )
}
