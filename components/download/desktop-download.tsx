"use client"

import { useState, useSyncExternalStore } from "react"
import { ChevronDown, Download } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { PlatformGlyph } from "@/components/download/platform-glyph"
import { detectPlatform, PLATFORMS, type Platform } from "@/lib/downloads"

const nothing = () => () => {}

/** The visitor's computer, read once in the browser. The server draws the Mac until then. */
export function usePlatform(): Platform {
  return useSyncExternalStore(nothing, detectPlatform, () => "mac")
}

/** The download for the visitor's computer, with a picker above it for the other one. */
export function DesktopDownload({ className }: { className?: string }) {
  const detected = usePlatform()
  const [chosen, setChosen] = useState<Platform | null>(null)
  const platform = chosen ?? detected
  const { label, href } = PLATFORMS[platform]
  return (
    <div className={cn("flex flex-col items-start gap-4", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger className="-ml-2 inline-flex items-center gap-2 rounded-md px-2 py-1 type-prose outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring data-popup-open:bg-muted">
          <PlatformGlyph platform={platform} />
          {label}
          <ChevronDown strokeWidth={1.5} className="size-4 text-muted-foreground" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {(Object.keys(PLATFORMS) as Platform[]).map((p) => (
            <DropdownMenuItem key={p} onClick={() => setChosen(p)}>
              <PlatformGlyph platform={p} />
              {PLATFORMS[p].label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      {href ? (
        <Button size="lg" className="h-12 gap-2 rounded-xl px-6 text-base" nativeButton={false} render={<a href={href} />}>
          Download
          <Download strokeWidth={1.5} />
        </Button>
      ) : (
        <Button size="lg" variant="secondary" className="h-12 rounded-xl px-6 text-base" disabled>
          Coming soon
        </Button>
      )}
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
