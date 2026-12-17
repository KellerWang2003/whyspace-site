import type { Metadata } from "next"
import { DocPage } from "@/components/doc-page"

export const metadata: Metadata = { title: "Our vision · Whyspace" }

// Where Whyspace is going, as one column of reading text (Keller picked the letter look, Dec 17). It's about why
// the why matters (Keller, Dec 17), with the free plan story from the final deck. Generic examples only: no team,
// no names and no story that didn't happen.
export default function VisionPage() {
  return (
    <DocPage name="Our vision" title="Why we keep the why.">
      <p className="type-lead! text-muted-foreground">A decision answers one question. The reason behind it answers many more.</p>

      <h2>One reason guides many decisions</h2>
      <p>Say a team decides to offer a free plan. That answers one question: will there be a free plan?</p>
      <p>
        The reason answers much more. The team wants its first launch to reach small teams and students before big companies.
        That one reason already says:
      </p>
      <ul>
        <li>The brand should feel friendly rather than corporate.</li>
        <li>Outreach starts with student teams and small startups.</li>
        <li>People should be able to sign up without talking to sales.</li>
      </ul>
      <p>Nobody had to decide those again. The reason already had.</p>

      <h2>The why is what gets lost</h2>
      <p>
        Today everyone on a team works with their own AI. We make plans, specs and reports with it and send them to each other.
        Nobody reads them all, so we hand them to our own AI instead.
      </p>
      <p>
        What was decided makes it through. Why it was decided doesn&rsquo;t. Each AI guesses, and over time the guesses drift
        apart, and so does the work they put out.
      </p>

      <h2>With the why, everyone keeps going</h2>
      <p>
        Without the why, every new decision means asking around. With it, people and their agents can just keep going, and they
        decide the way the team would.
      </p>
      <p>
        That&rsquo;s why Whyspace saves each decision with its reason, right where it&rsquo;s made: in your chats with AI.
        Nobody has to write anything down.
      </p>

      <h2>Where it leads</h2>
      <p>Over time, the reasons a team saves show how it thinks and decides.</p>
      <p>
        Your Bobbin learns from them. It takes the small decisions the way you would, answers teammates while you&rsquo;re away,
        and brings the big ones back to you.
      </p>
      <p>Agents take on more of the small work, and people get their time back for deciding what matters and making things together.</p>

      <p className="mt-14! type-title!">Keep the why, and everyone keeps going.</p>
    </DocPage>
  )
}
