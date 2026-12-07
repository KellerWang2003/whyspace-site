import type { Metadata } from "next"
import { StoryBody } from "@/components/story/body"
import { StoryNav } from "@/components/story/nav"

export const metadata: Metadata = { title: "Whyspace · homepage story (draft)", robots: { index: false } }

// The homepage under its first address, kept while it's being reviewed. app/page.tsx is the same page.
export default function Story() {
  return (
    <>
      <StoryNav />
      <StoryBody />
    </>
  )
}
