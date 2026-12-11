import type { Metadata } from "next"
import { StoryNav } from "@/components/story/nav"
import { PageHero, PaintedCards } from "@/components/story/page-kit"
import { ClosingStory } from "@/components/story/sections"
import { FACTS } from "@/lib/facts"

export const metadata: Metadata = { title: "Help center · Whyspace" }

// Where to go for help: every card leads to a page that exists, and the last one to a person.
export default function HelpPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <PageHero color="leaf" name="Help" title="How can we help?" buttons={false} />
        <div className="mt-20 sm:mt-28">
          <PaintedCards
            cards={[
              { art: "chat", title: "Connect your AI tools", line: "Add Whyspace to Claude, ChatGPT, Gemini and the other AI tools your team uses.", href: "/ai-tools", go: "See the tools" },
              { art: "docs", title: "Common questions", line: "What Whyspace saves, who sees it, and how your Bobbin answers.", href: "/faq", go: "Read the answers" },
              { art: "overlay", title: "The desktop app", line: "Keep Whyspace on the edge of your screen, beside every app you use.", href: "/download", go: "Get the app" },
              { art: "credits", title: "Plans and AI credits", line: "What each plan includes, and how AI credits work.", href: "/pricing", go: "See pricing" },
              { art: "versions", title: "What’s new", line: "Everything we’ve shipped, newest first.", href: "/changelog", go: "See the changelog" },
              { art: "mail", title: "Write to us", line: `Still stuck? Email ${FACTS.email ?? "us"}.`, href: "/support", go: "Get support" },
            ]}
          />
        </div>
        <div className="mt-section">
          <ClosingStory />
        </div>
      </main>
    </>
  )
}
