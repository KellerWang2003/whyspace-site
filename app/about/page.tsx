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
          line="Work moves between people and AI tools all day, and the reasons behind it get left behind."
          buttons={false}
        >
          <Ground color="apricot">
            <Fit width={SHOT_W} height={SHOT_H} near={NEAR.home}>
              <AppShot shot="home" alt="Whyspace: a project's Home, with its newest decisions on the right." priority />
            </Fit>
          </Ground>
        </PageHero>
        <Words title="Why we built it">
          <p>Teams spend hours explaining the same decisions again, now to their AI tools as well as to each other. Each chat starts from zero, and the why gets lost on the way.</p>
          <p>Whyspace keeps those decisions in one place, with the reasons behind them, so teams spend less time re-explaining and more time creating together.</p>
        </Words>
        <PaintedCards
          title="What Whyspace does"
          cards={[
            { art: "chat", title: "It records decisions as you work.", line: "What your team decides in its AI tools is saved with the why, in the project it belongs to." },
            { art: "clash", title: "It keeps everyone aligned.", line: "Every teammate and every AI works from the same decisions, and an AI stops before it goes against one." },
            { art: "who", title: "It answers for you.", line: "Your Bobbin learns how you decide, so teammates can ask it instead of waiting for you." },
          ]}
        />
        <div className="mt-section">
          <ClosingStory />
        </div>
      </main>
    </>
  )
}
