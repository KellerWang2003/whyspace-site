import { cn } from "cn"
import { CardWash, type WashColor } from "@/components/brand/paint"

// The bento grid: four columns on a wide screen, tiles one, two (wide) or two by two (big) cells.
export function Bento({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("grid auto-rows-(--bento-row) gap-4 md:grid-cols-4", className)}>{children}</div>
}

// A tile: a title at the top, its picture below. A wash, when given, pools in a corner of the tile.
export function BentoTile({
  title,
  size = "one",
  wash,
  seed = 1,
  className,
  children,
}: {
  title: string
  size?: "one" | "wide" | "big"
  wash?: WashColor
  seed?: number
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "relative isolate flex flex-col gap-4 overflow-hidden rounded-card bg-layer p-7",
        size === "wide" && "md:col-span-2",
        size === "big" && "md:col-span-2 md:row-span-2",
        className,
      )}
    >
      {wash && <CardWash color={wash} seed={seed} />}
      <p className={cn("max-w-sm text-balance", size === "big" ? "type-title" : "type-heading")}>{title}</p>
      {children && <div className="mt-auto">{children}</div>}
    </div>
  )
}
