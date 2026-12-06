import type { Metadata } from "next"
import { APP_URL, SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Download · Whyspace" }

// The Mac app is the newest GitHub Release on this repo (whyspace-app's electron-builder makes it).
// The others turn into links when their builds are up.
const MAC_DMG = "https://github.com/KellerWang2003/whyspace-site/releases/latest/download/Whyspace.dmg"

const PLATFORMS: { name: string; href?: string }[] = [
  { name: "macOS", href: MAC_DMG },
  { name: "Windows" },
  { name: "Linux" },
]

export default function DownloadPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6 pt-24 pb-32">
        <h1 className="type-display text-balance">Download Whyspace</h1>
        <ul className="mt-10 divide-y rounded-lg border">
          {PLATFORMS.map((p) => (
            <li key={p.name} className="flex items-center justify-between gap-4 px-5 py-4">
              <span className="type-prose">{p.name}</span>
              {p.href ? (
                <Button nativeButton={false} render={<a href={p.href} />}>
                  Download
                </Button>
              ) : (
                <Button variant="secondary" disabled>
                  Coming soon
                </Button>
              )}
            </li>
          ))}
          <li className="flex items-center justify-between gap-4 px-5 py-4">
            <span className="type-prose">Web</span>
            <Button variant="outline" nativeButton={false} render={<a href={APP_URL} />}>
              Open Whyspace
            </Button>
          </li>
        </ul>
      </main>
    </>
  )
}
