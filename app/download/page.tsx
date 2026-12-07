import type { Metadata } from "next"
import { cn } from "cn"
import { Wash } from "@/components/brand/paint"
import { DesktopDownload } from "@/components/download/desktop-download"
import { DownloadCards, DOWNLOAD_QUESTIONS } from "@/components/download/download-cards"
import { DesktopScene } from "@/components/download/desktop-scene"
import { PAGE } from "@/components/story/layout"
import { NavRoom, StoryNav } from "@/components/story/nav"
import { HERO_SIZE, PagePill, Questions } from "@/components/story/page-kit"

export const metadata: Metadata = { title: "Download · Whyspace" }

// The desktop app's page (Keller, Dec 6, like Notion's): the title and the download for the visitor's computer on
// the left, a picture of the overlay beside an AI chat on the right, then three cards on what only the desktop app
// does. In the other pages' look since Dec 7: the pictures of Whyspace are real screenshots of the app.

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
        <DownloadCards />
        <Questions items={DOWNLOAD_QUESTIONS} />
      </main>
    </>
  )
}
