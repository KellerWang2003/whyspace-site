import { ArrowUp } from "lucide-react"
import { cn } from "cn"
import { ToolMark } from "@/components/tool-mark"
import { AppMark } from "@/components/story/app"

// Whyspace inside another AI tool, as a still picture for the pages. It's marked the same way as on the homepage:
// the tool by name, whose chat it is, and a chip with the w for what Whyspace did there.
export type Snippet = { tool: string; who: string; ask: string; did: keyof typeof DID; answer: string }

const DID = {
  logged: "Logged to Whyspace",
  read: "Read from Whyspace",
  saved: "Saved to Whyspace",
  clash: "Goes against a decision",
}

export function ToolSnippet({ tool, who, ask, did, answer, className }: Snippet & { className?: string }) {
  const clash = did === "clash"
  return (
    <div className={cn("w-80 overflow-hidden rounded-2xl border bg-paper text-left", className)}>
      <div className="flex h-10 items-center gap-2 border-b px-4 type-body">
        <ToolMark name={tool} className="size-4" />
        <span className="font-medium">{tool}</span>
        <span className="text-muted-foreground">{who}</span>
      </div>
      <div className="flex flex-col gap-3 p-4 type-body">
        <div className="max-w-5/6 self-end rounded-2xl bg-muted px-3.5 py-2">{ask}</div>
        <span className={cn("flex w-fit items-center gap-2 rounded-full py-1.5 pr-3.5 pl-3 type-label", clash ? "bg-rose-wash text-destructive" : "bg-leaf-wash")}>
          <AppMark className={cn("h-3", clash && "fill-destructive")} />
          {DID[did]}
        </span>
        <p>{answer}</p>
        <div className="flex items-center justify-between rounded-xl border px-3 py-2 text-muted-foreground">
          Reply
          <span className="grid size-6 place-items-center rounded-full bg-foreground text-paper">
            <ArrowUp strokeWidth={1.5} className="size-3.5" />
          </span>
        </div>
      </div>
    </div>
  )
}
