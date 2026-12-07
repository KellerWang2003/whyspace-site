import { cn } from "cn"
import type { Platform } from "@/lib/downloads"

/** Apple's and Microsoft's marks, in the text color, for the platform picker. */
export function PlatformGlyph({ platform, className }: { platform: Platform; className?: string }) {
  if (platform === "windows") {
    return (
      <svg viewBox="0 0 24 24" className={cn("size-4 shrink-0 fill-current", className)} aria-hidden>
        <path d="M3 5.5 10.5 4.5v7H3zM11.5 4.4 21 3v8.5h-9.5zM3 12.5h7.5v7L3 18.5zM11.5 12.5H21V21l-9.5-1.4z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 814 1000" className={cn("size-4 shrink-0 fill-current", className)} aria-hidden>
      <path d="M788 341c-6 4-108 62-108 190 0 148 130 200 134 202-1 3-21 72-69 142-43 62-88 124-156 124s-86-40-165-40c-77 0-104 41-166 41s-106-57-156-127C44 791 0 669 0 553c0-186 121-285 240-285 63 0 116 42 155 42 38 0 97-44 169-44 27 0 126 2 192 75zM555 165c29-35 50-83 50-131 0-7-1-13-2-19-47 2-104 32-138 72-27 30-52 78-52 127 0 8 1 15 2 17 3 1 8 2 13 2 43 0 96-28 127-68z" />
    </svg>
  )
}
