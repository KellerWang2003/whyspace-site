import type { Metadata } from "next"
import { AppShot, NEAR, SHOT_H, SHOT_W } from "@/components/story/app-shot"
import { Fit } from "@/components/story/fit"
import { StoryNav } from "@/components/story/nav"
import { Ground, PageHero, PaintedCards, Words } from "@/components/story/page-kit"
import { ClosingStory } from "@/components/story/sections"

export const metadata: Metadata = { title: "About · Whyspace" }

// Why Whyspace exists and what it does, in the other pages' look. Only what's true of the product: no team, no
// numbers and no story that didn't happen.
export default function AboutPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <PageHero
          color="apricot"
          name="About"
          title="We help teams keep decisions in context."
          line="Work moves between people and AI tools, and the reasons get lost."
          buttons={false}
        >
          <Ground color="apricot">
            <Fit width={SHOT_W} height={SHOT_H} near={NEAR.home}>
              <AppShot shot="home" alt="Whyspace: a project's Home, with its newest decisions on the right." priority />
            </Fit>
          </Ground>
        </PageHero>
        <Words title="Why we built it">
          <p>Teams explain the same decisions again and again, to each other and now to their AI tools. Every chat starts from zero.</p>
          <p>Whyspace keeps those decisions and their reasons in one place, so teams spend less time re-explaining and more time creating together.</p>
        </Words>
        <PaintedCards
          title="What Whyspace does"
          cards={[
            { art: "chat", title: "It records decisions as you work.", line: "What your team decides in AI tools is saved with the why, in its project." },
            { art: "clash", title: "It keeps everyone aligned.", line: "Every teammate and AI works from the same decisions, and asks before going against one." },
            { art: "who", title: "It answers for you.", line: "Your Bobbin learns how you decide, so teammates ask it instead of waiting." },
          ]}
        />
        <div className="mt-section">
          <ClosingStory />
        </div>
      </main>
    </>
  )
}
