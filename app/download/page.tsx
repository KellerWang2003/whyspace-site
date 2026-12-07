import type { Metadata } from "next"
import { Wash } from "@/components/brand/paint"
import { DesktopDownload } from "@/components/download/desktop-download"
import { DownloadCards, DOWNLOAD_QUESTIONS } from "@/components/download/download-cards"
import { DesktopScene } from "@/components/download/desktop-scene"
import { NavRoom, StoryNav } from "@/components/story/nav"
import { HERO_SIZE, Questions } from "@/components/story/page-kit"

export const metadata: Metadata = { title: "Download · Whyspace" }

// The desktop app's page (Keller, Dec 6, like Notion's). Since Dec 7 it opens with only the headline and one big
// button, centered, with the picture of the overlay beside an AI chat under them (real screenshots of the app), then
// three cards on what only the desktop app does.

export default function DownloadPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <section className="relative isolate overflow-clip">
          <Wash color="sky" corner="top-left" seed={11} />
          <NavRoom />
          <div className="mx-auto flex max-w-5xl flex-col items-center px-page pt-20 text-center sm:pt-28">
            <h1 className="max-w-3xl type-hero text-balance" style={HERO_SIZE}>
              Keep Whyspace beside every app you use.
            </h1>
            <DesktopDownload className="mt-12" />
          </div>
          <div className="mx-auto mt-16 max-w-5xl px-page sm:mt-20">
            <DesktopScene />
          </div>
        </section>
        <DownloadCards />
        <Questions items={DOWNLOAD_QUESTIONS} />
      </main>
    </>
  )
}
