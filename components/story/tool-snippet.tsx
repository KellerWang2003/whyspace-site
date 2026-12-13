import { ArrowUp } from "lucide-react"
import { cn } from "cn"
import { ToolMark } from "@/components/tool-mark"
import { AppMark } from "@/components/story/app"
import Image from "next/image"

// Whyspace inside another AI tool, as a still picture for the pages. It's marked the same way as on the homepage:
// whose chat it is, the tool's mark, and a chip with the w for what Whyspace did there.
export type Snippet = { tool: string; who: string; ask: string; did: keyof typeof DID; answer: string }

// The generic team's photos, by role (public/people). A chat always shows a real face, never an initial (Keller, Dec 10).
const PHOTO: Record<string, string> = { "Product manager": "priya", Marketer: "dana", Engineer: "sam", Designer: "maya" }
/** The photo of the person in a role, from public/people. */
export const photoOf = (who: string) => `/people/${PHOTO[who] ?? "you"}.webp`

/** The top of a chat in an AI tool: the person and their role lead, and the tool is only its small mark on the right (Keller, Dec 7: where the chat is doesn't need the weight). */
export function ChatHead({ tool, who }: { tool: string; who: string }) {
  return (
    <div className="flex h-10 items-center gap-2 border-b px-4 type-body">
      <Image src={photoOf(who)} alt="" width={48} height={48} unoptimized className="size-6 shrink-0 rounded-full object-cover" />
      <span className="font-medium">{who}</span>
      <span className="sr-only">, in {tool}</span>
      <ToolMark name={tool} className="ml-auto size-4" />
    </div>
  )
}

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
      <ChatHead tool={tool} who={who} />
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
