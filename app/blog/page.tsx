import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { StoryNav } from "@/components/story/nav"
import { PageHero } from "@/components/story/page-kit"
import { ClosingStory } from "@/components/story/sections"

export const metadata: Metadata = { title: "Blog · Whyspace" }

// No posts yet, and the page says so instead of showing made-up ones. Until there are, it points to the changelog.
export default function BlogPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <PageHero color="lavender" name="Blog" title="Nothing posted yet." buttons={false} />
        <div className="mt-16 sm:mt-20">
          <ClosingStory title="Everything we’ve shipped is in the changelog.">
            <Button size="xl" variant="outline" nativeButton={false} render={<Link href="/changelog" />} className="mt-10" style={{ background: "var(--color-paper)" }}>
              See the changelog
            </Button>
          </ClosingStory>
        </div>
      </main>
    </>
  )
}
