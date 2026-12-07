"use client"

import { useState, useSyncExternalStore } from "react"
import { Globe } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { PlatformGlyph } from "@/components/download/platform-glyph"
import { detectPlatform, PLATFORMS, type Platform } from "@/lib/downloads"
import { APP_URL } from "@/lib/site"

const nothing = () => () => {}

/** A quiet link in the line under the big button. */
const OTHER = "inline-flex items-center gap-1.5 rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-ring"

/** The visitor's computer, read once in the browser. The server draws the Mac until then. */
export function usePlatform(): Platform {
  return useSyncExternalStore(nothing, detectPlatform, () => "mac")
}

/** The download for the visitor's computer as one big button, with a quiet line under it: the other computer, which
 *  switches the button, and the web app (Keller, Dec 7: the options sit below the button, not in it). */
export function DesktopDownload({ className }: { className?: string }) {
  const detected = usePlatform()
  const [chosen, setChosen] = useState<Platform | null>(null)
  const platform = chosen ?? detected
  const other: Platform = platform === "windows" ? "mac" : "windows"
  const { href } = PLATFORMS[platform]
  const name = platform === "windows" ? "Windows" : "Mac"
  return (
    <div className={cn("flex flex-col items-center gap-5", className)}>
      {href ? (
        <Button size="2xl" data-press="none" nativeButton={false} render={<a href={href} />}>
          <PlatformGlyph platform={platform} className="size-5" />
          Download for {name}
        </Button>
      ) : (
        <Button size="2xl" variant="secondary" data-press="none" className="text-muted-foreground disabled:opacity-100" disabled>
          <PlatformGlyph platform={platform} className="size-5" />
          Coming soon to {name}
        </Button>
      )}
      <div className="flex items-center gap-5 type-body">
        <button type="button" onClick={() => setChosen(other)} className={OTHER}>
          <PlatformGlyph platform={other} />
          {PLATFORMS[other].label}
        </button>
        <span aria-hidden className="h-4 w-px bg-border" />
        <a href={APP_URL} className={OTHER}>
          <Globe className="size-4" strokeWidth={1.5} />
          Open in your browser
        </a>
      </div>
    </div>
  )
}

/** The overlay's shortcut, in the visitor's computer's keys. */
export function ShortcutKeys({ className }: { className?: string }) {
  const keys = usePlatform() === "windows" ? ["Ctrl", "Shift", "Y"] : ["⌘", "⇧", "Y"]
  return (
    <div className={cn("flex gap-2", className)}>
      {keys.map((k) => (
        <kbd key={k} className="grid h-14 min-w-14 place-items-center rounded-xl border border-b-4 bg-paper px-3 font-sans text-title">
          {k}
        </kbd>
      ))}
    </div>
  )
}
