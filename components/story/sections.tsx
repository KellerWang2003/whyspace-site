import { cn } from "cn"
import { Wash } from "@/components/brand/paint"
import { Reveal } from "@/components/reveal"
import { ProjectLanes } from "@/components/story/drawn"
import { PAGE, WASH_SOFT_TOP } from "@/components/story/layout"
import { Cta } from "@/components/story/cta"
import { FeaturePlay } from "@/components/story/feature-play"
import { ClosingPond } from "@/components/story/closing-pond"

// Your view across projects, drawn (Keller, Dec 10, in place of the Projects overview's screenshot): a card per
// project with who's at work in it now and what's new since you looked. It's about you keeping up while many
// agents work, not about managing projects.
export function ProjectsStory() {
  return (
    <section className="relative isolate overflow-hidden py-section">
      <Wash color="apricot" corner="top-right" seed={6} className={WASH_SOFT_TOP} />
      <h2 className="mx-auto max-w-3xl px-6 text-center type-display-xl text-balance">Keep up with every project, and every agent.</h2>
      <Reveal className={cn(PAGE, "mt-16")}>
        <ProjectLanes />
      </Reveal>
    </section>
  )
}

// The rest of what a team gets, as cards that each show a small picture of it. It closes the team's part of the page,
// so what's only for you (Bobbin, the overlay) isn't here. The cards are in feature-play.tsx.
export function FeaturesStory() {
  return (
    <section className="bg-layer py-section">
      <div className={PAGE}>
        <h2 className="type-display-xl text-balance">Everything else your team needs.</h2>
        <div className="mt-14">
          <FeaturePlay look="painted" />
        </div>
      </div>
    </section>
  )
}

// The close: one line and the download, set on a painting that runs the whole width and down under the footer
// (Keller, Dec 13, in place of the meadow card). The line is at the section titles' size (Keller, Dec 7). Other pages
// end on the same painting, with their own line, and their own button when the download isn't what comes next
// (`children`).
export function ClosingStory({ title = "Bring your team’s decisions into every chat.", children }: { title?: string; children?: React.ReactNode }) {
  return <ClosingPond title={title}>{children ?? <Cta onPaint className="mt-10" />}</ClosingPond>
}
