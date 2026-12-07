import { cn } from "cn"

const FACE = { apricot: "bg-apricot", lavender: "bg-lavender", sky: "bg-sky", rose: "bg-rose", leaf: "bg-leaf" } as const

// A message in a chat: who said it (a painted dot for their face), then what they said.
export function ChatBubble({
  who,
  face = "apricot",
  children,
  className,
}: {
  who: string
  face?: keyof typeof FACE
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("max-w-sm rounded-2xl bg-background px-4 py-3 text-left", className)}>
      <p className="mb-1 flex items-center gap-1.5 type-label text-muted-foreground">
        <span className={cn("size-5 rounded-full opacity-80", FACE[face])} />
        {who}
      </p>
      <p className="type-body">{children}</p>
    </div>
  )
}
