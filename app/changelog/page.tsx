import type { Metadata } from "next"
import { cn } from "cn"
import { Reveal } from "@/components/reveal"
import { AppShot, SHOT_H, SHOT_W, type Shot } from "@/components/story/app-shot"
import { Fit } from "@/components/story/fit"
import { PAGE } from "@/components/story/layout"
import { StoryNav } from "@/components/story/nav"
import { Ground, PageHero, ScreenShot } from "@/components/story/page-kit"
import { ClosingStory } from "@/components/story/sections"

export const metadata: Metadata = { title: "Changelog · Whyspace" }

// What really shipped to the app, newest first, by the day it went out (Pacific time), from the merged pull
// requests in whyspace-app. Only what people can use today: the desktop app's changes join once its first release
// is published. Pictures are real screenshots of the app with the generic team.

type Picture = { window: Shot; alt: string } | { shot: string; w: number; h: number; alt: string }
type Entry = { title: string; line: string; picture?: Picture }

const DAYS: { date: string; entries: Entry[] }[] = [
  {
    date: "December 6, 2026",
    entries: [
      { title: "Whyspace reads your meetings", line: "Connect Granola in Settings › Connectors, and what was decided in each meeting waits in Needs you, ready to log." },
      { title: "Docs keep their pictures and tables", line: "When an AI tool saves a doc to Whyspace, its pictures, tables and links come with it." },
      { title: "A place to start", line: "New workspaces get a Start here card: create a project, connect your AI tools, add a thread and invite your team." },
    ],
  },
  {
    date: "December 5, 2026",
    entries: [
      {
        title: "Active projects, rebuilt around today",
        line: "The board shows what needs you, who’s on what and what changed today in each project you’re working in.",
        picture: { window: "board", alt: "Whyspace: the Projects overview, with what changed today in each project." },
      },
      {
        title: "A simpler All projects",
        line: "Each project shows its cover, its name and when it was last updated, with a pin for the ones you use most.",
        picture: { shot: "all-projects", w: 648, h: 540, alt: "Whyspace: all your projects, each with its own painted cover, and a pin on the ones you use most." },
      },
      { title: "Artifacts open where you are", line: "Open an artifact from anywhere, and it opens over the page you’re on." },
    ],
  },
  {
    date: "December 4, 2026",
    entries: [
      {
        title: "More AI tools",
        line: "Gemini, Grok, Grok Build, Perplexity and Codex connect to Whyspace now too, and Claude and VS Code add it in one click.",
        picture: { shot: "connectors", w: 1104, h: 664, alt: "Whyspace settings: a Connect button beside each AI tool." },
      },
      { title: "GitHub repos in your projects", line: "Link your public GitHub repos to a project, and their pull requests and branches sit beside your decisions." },
      { title: "Anyone can start a workspace", line: "Create an account and a workspace without an invite." },
      { title: "AI credits", line: "Each workspace gets a pool of AI credits every month for Bobbin and Whyspace’s other AI features. Free has 300." },
      { title: "Tasks get their own page", line: "Every project’s tasks are together on one page." },
    ],
  },
  {
    date: "December 3, 2026",
    entries: [
      {
        title: "Bobbin logs decisions from chats",
        line: "Mention @Bobbin in a team chat, and what was decided is logged in your name.",
        picture: { shot: "bobbin-logs", w: 672, h: 560, alt: "Whyspace: you say where pricing goes in a team chat, and your Bobbin logs it as a decision under your message." },
      },
      { title: "The why is optional", line: "Nothing asks you for a why anymore. Add one under Why in the decision window when you want to." },
      { title: "A new logo", line: "Whyspace has a new painted w." },
    ],
  },
  {
    date: "December 2, 2026",
    entries: [
      {
        title: "Bobbin answers in chats",
        line: "Your Bobbin answers teammates’ questions from your decisions while you’re away, or drafts your reply for you to send.",
        picture: { shot: "bobbin-answers", w: 684, h: 570, alt: "Whyspace: Dana asks whether pricing goes in the main nav, and your Bobbin answers from your decision while you’re away." },
      },
      { title: "Meet Bobbin", line: "Each person’s AI teammate is now called their Bobbin." },
      {
        title: "Every version kept",
        line: "A decision is decided the moment it’s logged. Edit it, archive it, or bring back an older version.",
        picture: { shot: "decision-window", w: 672, h: 560, alt: "Whyspace: a decision with its why and its history: who changed it, and through which AI tool." },
      },
      { title: "Context docs", line: "Every project and thread keeps a short doc on what it’s for, where it stands and what’s still open." },
    ],
  },
  {
    date: "November 23, 2026",
    entries: [
      { title: "Whyspace judges clashes", line: "Each new decision is checked against your team’s, and an AI tool stops before it goes against one." },
      { title: "AI tools save docs", line: "AI tools save and update docs in Whyspace, always at the newest version." },
      { title: "Ask your Bobbin", line: "Ask a question, and your Bobbin answers from your team’s decisions and docs." },
    ],
  },
]

function EntryPicture({ picture }: { picture: Picture }) {
  return (
    <Ground color="leaf" seed={picture.alt.length % 9} className="mt-6 sm:px-10 sm:pt-12 sm:pb-12">
      {"window" in picture ? (
        <Fit width={SHOT_W} height={SHOT_H}>
          <AppShot shot={picture.window} alt={picture.alt} />
        </Fit>
      ) : (
        <div className="mx-auto" style={{ maxWidth: picture.w }}>
          <ScreenShot shot={picture.shot} w={picture.w} h={picture.h} alt={picture.alt} />
        </div>
      )}
    </Ground>
  )
}

export default function ChangelogPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <PageHero color="leaf" name="Changelog" title="What’s new in Whyspace." buttons={false} />
        <section className="pt-20 pb-section sm:pt-28">
          <div className={cn(PAGE, "flex flex-col gap-24")}>
            {DAYS.map((day) => (
              <div key={day.date} className="grid gap-x-20 gap-y-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)]">
                <h2 className="type-heading text-muted-foreground lg:sticky lg:top-24 lg:self-start">
                  <time>{day.date}</time>
                </h2>
                <div className="flex max-w-4xl flex-col gap-14">
                  {day.entries.map((e) => (
                    <Reveal key={e.title}>
                      <article>
                        <h3 className="type-title text-balance">{e.title}</h3>
                        <p className="mt-2 max-w-2xl type-subhead text-pretty text-muted-foreground">{e.line}</p>
                        {e.picture && <EntryPicture picture={e.picture} />}
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <ClosingStory />
      </main>
    </>
  )
}
