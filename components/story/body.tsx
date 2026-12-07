import { StoryHero } from "@/components/story/hero"
import { ScrollStory } from "@/components/story/scroll-story"
import { BobbinStory } from "@/components/story/bobbin"
import { BobbinIntro } from "@/components/story/bobbin-intro"
import { BobbinNight } from "@/components/story/bobbin-night"
import { BobbinTurn, ClosingStory, FeaturesStory, ProjectsStory } from "@/components/story/sections"

// The homepage's sections, in order, under whichever nav is being tried.
export function StoryBody() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Part one, your team: the promise, the story of a decision, and the rest a team gets. */}
      <StoryHero />
      <ScrollStory />
      <FeaturesStory />
      {/* Part two, Bobbin: what it's for, who it is, the night that shows it, and what else it does. */}
      <BobbinTurn />
      <BobbinIntro />
      <BobbinNight />
      <BobbinStory />
      {/* Then your view across projects, and the close. */}
      <ProjectsStory />
      <ClosingStory />
    </main>
  )
}
