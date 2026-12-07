"use client"

import { useState, useSyncExternalStore } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { PlatformGlyph } from "@/components/download/platform-glyph"
import { detectPlatform, PLATFORMS, type Platform } from "@/lib/downloads"

const nothing = () => () => {}

/** The big download button's first half: square where it meets the arrow. */
const HALF = "relative rounded-r-none! focus-visible:z-10"

/** The visitor's computer, read once in the browser. The server draws the Mac until then. */
export function usePlatform(): Platform {
  return useSyncExternalStore(nothing, detectPlatform, () => "mac")
}

/** The download for the visitor's computer as one big button, with the other computer behind its arrow, so the
 *  picker is part of the button (Keller, Dec 7). The theme rounds every button, so each half squares the corners where
 *  they meet, and the half with the keyboard's focus sits on top so its ring shows whole. */
export function DesktopDownload({ className }: { className?: string }) {
  const detected = usePlatform()
  const [chosen, setChosen] = useState<Platform | null>(null)
  const platform = chosen ?? detected
  const { href } = PLATFORMS[platform]
  const name = platform === "windows" ? "Windows" : "Mac"
  return (
    <div className={cn("inline-flex", className)}>
      {href ? (
        <Button size="2xl" data-press="none" className={HALF} nativeButton={false} render={<a href={href} />}>
          <PlatformGlyph platform={platform} className="size-5" />
          Download for {name}
        </Button>
      ) : (
        <Button size="2xl" variant="secondary" data-press="none" className={cn(HALF, "text-muted-foreground disabled:opacity-100")} disabled>
          <PlatformGlyph platform={platform} className="size-5" />
          Coming soon to {name}
        </Button>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              size="2xl"
              variant={href ? "default" : "secondary"}
              data-press="none"
              aria-label="Choose your computer"
              className="relative rounded-l-none! border-l border-current/15 px-4 focus-visible:z-10 has-[>svg]:px-4"
            />
          }
        >
          <ChevronDown strokeWidth={1.5} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {(Object.keys(PLATFORMS) as Platform[]).map((p) => (
            <DropdownMenuItem key={p} onClick={() => setChosen(p)}>
              <PlatformGlyph platform={p} />
              {PLATFORMS[p].label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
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
