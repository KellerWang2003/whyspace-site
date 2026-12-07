// One layout for every product and solution page, in the homepage's look: the page's name and line, a real
// picture of the app on the page's own color, cards that each show one thing, a few questions, and the card that
// closes the page. What each page says and shows is in lib/pages.ts.
import type { WashColor } from "@/components/brand/paint"
import { LogoStrip } from "@/components/ds/logo-strip"
import { AppShot, NEAR, SHOT_H, SHOT_W } from "@/components/story/app-shot"
import { NightScene } from "@/components/story/bobbin-night"
import { Fit } from "@/components/story/fit"
import { StoryNav } from "@/components/story/nav"
import { Cards, Ground, PageHero, Questions, ScreenShot } from "@/components/story/page-kit"
import { ClosingStory } from "@/components/story/sections"
import { ToolSnippet } from "@/components/story/tool-snippet"
import type { FeaturePageData, FirstPicture } from "@/lib/pages"

// How far a tool's chat hangs past the window's sides and bottom when it stands beside it, as on the homepage.
const OUT = 96
const DOWN = 48

function First({ picture, color }: { picture: FirstPicture; color: WashColor }) {
  if ("night" in picture) return <NightScene />
  if ("window" in picture && picture.beside) {
    const [left, right] = picture.beside
    const shot = <AppShot shot={picture.window} alt={picture.alt} priority />
    return (
      <Ground color={color} className="sm:px-8">
        <div className="max-md:hidden">
          <Fit width={SHOT_W + OUT * 2} height={SHOT_H + DOWN}>
            <div className="absolute top-0" style={{ left: OUT }}>
              {shot}
            </div>
            <ToolSnippet {...left} className="absolute bottom-0 left-0" />
            <ToolSnippet {...right} className="absolute right-0 bottom-0" />
          </Fit>
        </div>
        {/* On a phone they stack: said in one tool, kept in Whyspace, read in another. */}
        <div className="mx-auto flex max-w-sm flex-col gap-3 md:hidden">
          <ToolSnippet {...left} className="w-full" />
          <Fit width={SHOT_W} height={SHOT_H} near={NEAR[picture.window]}>
            {shot}
          </Fit>
          <ToolSnippet {...right} className="w-full" />
        </div>
      </Ground>
    )
  }
  return (
    <Ground color={color}>
      {"window" in picture ? (
        <Fit width={SHOT_W} height={SHOT_H} near={NEAR[picture.window]}>
          <AppShot shot={picture.window} alt={picture.alt} priority />
        </Fit>
      ) : (
        // A dialog shows near its own size, with the page's color around it.
        <div className="mx-auto max-w-5xl">
          <ScreenShot shot={picture.dialog} w={picture.w} h={picture.h} alt={picture.alt} near={picture.near} priority />
        </div>
      )}
    </Ground>
  )
}

export function FeaturePage({ page }: { page: FeaturePageData }) {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <PageHero color={page.color} name={page.name} title={page.title} line={page.line}>
          <First picture={page.first} color={page.color} />
        </PageHero>
        {page.tools && <LogoStrip className="mx-auto mt-section w-full max-w-7xl" />}
        <Cards cards={page.cards} color={page.color} />
        <Questions items={page.faq} />
        <ClosingStory title={page.closing} />
      </main>
    </>
  )
}
