import type { Metadata } from "next"
import { mailto } from "@/components/fact"
import { Button } from "@/components/ui/button"
import { StoryNav } from "@/components/story/nav"
import { PageHero } from "@/components/story/page-kit"
import { ClosingStory } from "@/components/story/sections"

export const metadata: Metadata = { title: "Careers · Whyspace" }

// No open roles, said plainly, with the way to hear about one.
export default function CareersPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <PageHero color="sky" name="Careers" title="We aren’t hiring yet." buttons={false} />
        <div className="mt-16 sm:mt-20">
          <ClosingStory title="Want to hear when we are? Write to us.">
            <Button size="xl" variant="outline" nativeButton={false} render={<a href={mailto("Careers") ?? "/support"} />} className="mt-10" style={{ background: "var(--color-paper)" }}>
              Contact us
            </Button>
          </ClosingStory>
        </div>
      </main>
    </>
  )
}
