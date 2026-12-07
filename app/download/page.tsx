import type { Metadata } from "next"
import { NavRoom, StoryNav } from "@/components/story/nav"
import { DesktopDownload, ShortcutKeys } from "@/components/download/desktop-download"
import { AiChat, DesktopScene, Notice, Panel, Pill, SystemBar } from "@/components/download/desktop-scene"

export const metadata: Metadata = { title: "Download · Whyspace" }

// The desktop app's page (Keller, Dec 6): like Notion's, the download for the visitor's computer under a big
// title, and what only the desktop app does (the overlay over other apps) in pictures below.

function Feature({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border">
      <div aria-hidden className="relative h-72 overflow-hidden bg-muted">
        {children}
      </div>
      <h2 className="p-6 type-title text-balance">{title}</h2>
    </div>
  )
}

export default function DownloadPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col pb-32">
        <NavRoom />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pt-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="type-display text-balance">Keep Whyspace beside every app you use.</h1>
            <DesktopDownload className="mt-10" />
          </div>
          <DesktopScene className="hidden aspect-4/3 sm:block lg:col-span-7" />
        </div>
        <div className="mx-auto mt-24 grid w-full max-w-6xl gap-4 px-6 md:grid-cols-3">
          <Feature title="It floats over your AI tools.">
            <Panel clash={false} className="absolute top-8 right-16 origin-top-right scale-90" />
            <Pill className="absolute top-12 right-4" />
          </Feature>
          <Feature title="It stops you before a clash.">
            <AiChat className="absolute top-20 -left-6 h-64 w-80 opacity-60" />
            <Notice className="absolute top-6 left-6 w-72" />
          </Feature>
          <Feature title="It’s one shortcut away.">
            <SystemBar compact />
            <div className="absolute inset-0 grid place-items-center">
              <ShortcutKeys />
            </div>
          </Feature>
        </div>
      </main>
    </>
  )
}
