import type { Metadata } from "next"
import { StoryNav } from "@/components/story/nav"
import { PageHero, PaintedCards, Questions } from "@/components/story/page-kit"
import { ClosingStory } from "@/components/story/sections"
import { FACTS } from "@/lib/facts"

export const metadata: Metadata = { title: "Security · Whyspace" }

// How Whyspace keeps a team's decisions to the team. Only what the product does today, in the privacy policy's
// words where they overlap: no certifications or promises it doesn't keep.
export default function SecurityPage() {
  const email = FACTS.email ?? "us"
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <PageHero color="lavender" name="Security" title="Your decisions stay with your team." buttons={false} />
        <div className="mt-20 sm:mt-28">
          <PaintedCards
            cards={[
              { art: "who", title: "People see only what they’re in.", line: "The database’s own rules decide who sees what. Someone invited to one project sees only that project." },
              { art: "lock", title: "AI tools reach only what you can.", line: "A connected AI tool signs in as you, and can only use Whyspace’s own tools for decisions, docs and projects." },
              { art: "versions", title: "Every change is kept.", line: "Each version of a decision records who changed it and with which AI tool, and any version can come back." },
              { art: "chat", title: "Your Bobbin shares only what everyone can see.", line: "It answers from your decisions, only in projects that you, the person asking and everyone in the chat are in." },
              { art: "repo", title: "GitHub stays read-only.", line: "Whyspace reads the public repos you link. It never writes to GitHub, stores no code and keeps no GitHub sign-in." },
              { art: "docs", title: "Your data doesn’t train AI.", line: "Whyspace’s AI runs on Anthropic’s Claude, whose terms don’t let it train models on what we send." },
            ]}
          />
        </div>
        <div className="mt-section">
          <Questions
            items={[
              { q: "Where is my data kept?", a: "With Supabase, in the United States. The companies that run Whyspace for us are listed on the subprocessors page." },
              { q: "Can I turn Whyspace’s AI off?", a: "Yes. A workspace’s owner turns AI off for everyone in Settings › General." },
              { q: "How do I report a security problem?", a: `Email ${email}.` },
              { q: "How do I delete my data?", a: `Email ${email} from the address you sign in with, and we delete your account within ${FACTS.deleteWithin ?? "a set time"}.` },
            ]}
          />
        </div>
        <ClosingStory />
      </main>
    </>
  )
}
