import type { Metadata } from "next"
import { PricingPlans } from "@/components/pricing/plans"
import { StoryNav } from "@/components/story/nav"
import { PageHero, Questions } from "@/components/story/page-kit"
import { ClosingStory } from "@/components/story/sections"

const TITLE = "Start free. Upgrade when your team needs more."
const LINE = "Paid plans add clash detection, Slack and more AI credits."

export const metadata: Metadata = { title: "Pricing · Whyspace", description: `${TITLE} ${LINE}` }

const QUESTIONS = [
  { q: "What uses AI credits?", a: "Your Bobbin’s answers, catch-ups, clash checks and the decisions it logs. Chats in your own AI tools don’t." },
  { q: "What happens when we run out?", a: "Your Bobbin pauses until next month. Your decisions and docs stay as they are." },
  { q: "How does paying yearly work?", a: "You pay for the year up front and save 20%." },
]

export default function PricingPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <PageHero color="leaf" name="Pricing" title={TITLE} line={LINE} buttons={false}>
          <PricingPlans />
        </PageHero>
        <Questions items={QUESTIONS} />
        <ClosingStory />
      </main>
    </>
  )
}
