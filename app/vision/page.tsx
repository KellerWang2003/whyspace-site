import type { Metadata } from "next"
import { DocPage } from "@/components/doc-page"

export const metadata: Metadata = { title: "Our vision · Whyspace" }

// Where Whyspace is going, as one column of reading text (Keller picked the letter look, Dec 17). Generic examples
// only: no team, no names and no story that didn't happen.
export default function VisionPage() {
  return (
    <DocPage name="Our vision" title="Teams should spend their time creating, not re-explaining.">
      <p className="type-lead! text-muted-foreground">
        We&rsquo;re building toward teams where people decide together, and every AI they work with knows why.
      </p>

      <h2>What we see</h2>
      <p>Everyone on a team now works with their own AI. We make plans, specs and reports with it, and send them to each other.</p>
      <p>
        Nobody reads them all. We hand them to our own AI instead. What was decided makes it through. Why it was decided gets
        lost on the way, so each AI guesses, and the guesses drift apart.
      </p>

      <h2>What we believe</h2>
      <h3>1. One why guides many decisions.</h3>
      <p>
        A free plan for small teams also says how the site should sound and who to call first. Save the reason, and the next
        decision needs no back and forth.
      </p>
      <h3>2. The record should keep itself.</h3>
      <p>Decisions happen in chats with AI, so that&rsquo;s where they should be saved. Nobody should have to write anything down.</p>
      <h3>3. Judgment is what people bring.</h3>
      <p>AI can write the plan. Deciding what matters is still up to you, and it&rsquo;s why each person matters on a team.</p>

      <h2>Where we&rsquo;re going</h2>
      <p>Over time, the reasons a team saves show how it thinks and decides.</p>
      <p>
        Your Bobbin learns from them. It takes the small decisions the way you would, answers teammates while you&rsquo;re away,
        and brings the big ones back to you.
      </p>
      <p>
        Agents take on more of the small work. People get their time back for what only people can do: deciding what matters,
        and making things together.
      </p>

      <p className="mt-14! type-title!">Spend more time creating together.</p>
    </DocPage>
  )
}
