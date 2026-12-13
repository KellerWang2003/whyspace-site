import type { Metadata } from "next"
import { StoryBody } from "@/components/story/body"
import { StoryNav } from "@/components/story/nav"

export const metadata: Metadata = {
  title: "Whyspace · Your team’s decisions, available to every agent",
  description: "Whyspace turns everyday chats with AI into one source of truth for your team.",
}

// The homepage (Keller, Dec 6): a story told as you scroll, in components/story.
export default function Home() {
  return (
    <>
      <StoryNav clear />
      <StoryBody />
    </>
  )
}
