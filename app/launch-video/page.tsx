import type { Metadata } from "next"
import { PAGE } from "@/components/story/layout"
import { NavRoom, StoryNav } from "@/components/story/nav"

const SITE = "https://www.whyspace.app"

// The launch video at its own address, for sharing by link (Keller, Dec 17). Nothing on the site links here, and
// it stays out of search (the mp4 too, through next.config.ts).
export const metadata: Metadata = {
  title: "Launch video · Whyspace",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Whyspace",
    url: `${SITE}/launch-video`,
    description: "Your team’s why, in one space.",
    images: [{ url: `${SITE}/launch-video/poster.jpg`, width: 1920, height: 1080 }],
    videos: [{ url: `${SITE}/launch-video/whyspace-launch-video.mp4`, type: "video/mp4", width: 1920, height: 1080 }],
  },
}

export default function LaunchVideoPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <NavRoom />
        {/* Sized to fit the screen under the nav (h-16) with py-8 around it, so the whole video shows without scrolling. */}
        <section className={`${PAGE} flex flex-1 flex-col items-center justify-center py-8`}>
          <video
            className="aspect-video w-full max-w-[calc((100svh-(--spacing(32)))*16/9)] rounded-card bg-layer"
            src="/launch-video/whyspace-launch-video.mp4"
            poster="/launch-video/poster.jpg"
            controls
            playsInline
            preload="metadata"
          >
            <track kind="captions" src="/launch-video/captions.vtt" srcLang="en" label="English" />
          </video>
        </section>
      </main>
    </>
  )
}
