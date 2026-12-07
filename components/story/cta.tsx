import Link from "next/link"
import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"

// The two buttons that end the hero and the page: plain buttons with their usual hover (Keller, Dec 6: no paint,
// no moving arrows).

// On a painted ground the second button is paper, since its usual see-through gray would take the paint's color.
const ON_PAINT = { background: "var(--color-paper)" }

export function Cta({ onPaint, className }: { onPaint?: boolean; className?: string }) {
  return (
    <div className={className}>
      <div className="flex flex-wrap justify-center gap-3">
        <Button size="xl" nativeButton={false} render={<Link href="/download" />}>
          <Download strokeWidth={1.5} />
          Download
        </Button>
        <Button size="xl" variant="outline" nativeButton={false} render={<Link href="/demo" />} style={onPaint ? ON_PAINT : undefined}>
          Request a demo
        </Button>
      </div>
    </div>
  )
}
