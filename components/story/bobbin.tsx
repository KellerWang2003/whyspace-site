// The homepage's Bobbin part, in one section (Keller, Dec 7: shorter, and nothing that moves while you read).
// Everyone's Bobbins, yours in the middle, and what it's for; the picture that shows it (bobbin-night.tsx): your
// teammate online, you offline, your Bobbin answering; then the three other things it does, each as a small piece
// of the app on its own color.
import { cn } from "cn"
import { CardWash, type WashColor } from "@/components/brand/paint"
import { Reveal } from "@/components/reveal"
import { BobbinFace, MINE, type Face } from "@/components/story/bobbin-face"
import { NightScene } from "@/components/story/bobbin-night"
import { PAGE } from "@/components/story/layout"

// Your teammates' Bobbins, two on each side of yours.
const TEAM: { face: Face; label: string }[] = [
  { face: { pigment: "apricot", shape: "note", eyes: "dots", mouth: "smile", seed: 5 }, label: "The designer’s Bobbin" },
  { face: { pigment: "sky", shape: "arch", eyes: "happy", mouth: "flat", seed: 9 }, label: "The engineer’s Bobbin" },
  { face: { pigment: "rose", shape: "drop", eyes: "wide", mouth: "smile", seed: 14 }, label: "The product manager’s Bobbin" },
  { face: { pigment: "leaf", shape: "star", eyes: "dots", mouth: "smile", seed: 21 }, label: "The marketer’s Bobbin" },
]

function Window({ children }: { children: React.ReactNode }) {
  return <div className="w-full max-w-72 rounded-window border bg-paper p-4 text-left">{children}</div>
}

function Said({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-2.5">
      <BobbinFace face={MINE} className="size-6 shrink-0" />
      <p className="type-body">{children}</p>
    </div>
  )
}

const MORE: { title: string; color: WashColor; art: React.ReactNode }[] = [
  {
    title: "Ask about any project",
    color: "sky",
    art: (
      <Window>
        <p className="ml-auto w-fit max-w-56 rounded-lg bg-muted px-3 py-2 type-body">Why does sign-up only ask for an email?</p>
        <div className="mt-3">
          <Said>People were dropping off at sign-up, so you kept it to an email.</Said>
        </div>
      </Window>
    ),
  },
  {
    title: "Decisions logged from chat",
    color: "leaf",
    art: (
      <Window>
        <div className="flex gap-3">
          <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-muted type-label text-muted-foreground">
            Y
          </span>
          <div>
            <p className="flex items-baseline gap-2">
              <span className="type-body font-medium">You</span>
              <span className="type-label text-muted-foreground tabular-nums">14:10</span>
            </p>
            <p className="mt-0.5 type-body">Let’s put pricing in the main nav.</p>
          </div>
        </div>
        <div className="mt-3 ml-11 flex items-center gap-2 rounded-lg border px-2.5 py-2">
          <BobbinFace face={MINE} className="size-5 shrink-0" />
          <div>
            <p className="type-label text-muted-foreground">Logged by your Bobbin</p>
            <p className="type-body font-medium">Put pricing in the main nav</p>
          </div>
        </div>
      </Window>
    ),
  },
  {
    title: "Catch-up summaries",
    color: "apricot",
    art: (
      <Window>
        <p className="type-label text-muted-foreground">Since you last looked</p>
        <div className="mt-2.5">
          <Said>Priya added three decisions, and Dana updated the launch plan.</Said>
        </div>
      </Window>
    ),
  },
]

export function BobbinStory() {
  return (
    <section className={cn(PAGE, "py-section")}>
      <div className="text-center">
        {/* Your Bobbin among your teammates' (Keller, Dec 14: a tighter, quieter row over the title). */}
        <div className="flex items-center justify-center gap-2">
          {TEAM.slice(0, 2).map((t) => (
            <BobbinFace key={t.label} face={t.face} label={t.label} className="size-8" />
          ))}
          <BobbinFace face={MINE} label="Your Bobbin" className="size-12" />
          {TEAM.slice(2).map((t) => (
            <BobbinFace key={t.label} face={t.face} label={t.label} className="size-8" />
          ))}
        </div>
        <h2 className="mx-auto mt-6 max-w-4xl type-display-xl text-balance lg:max-w-none lg:text-nowrap">Keep your product team running 24/7.</h2>
        <p className="mx-auto mt-5 max-w-xl type-lead text-balance text-muted-foreground md:max-w-none">
          Bobbin learns from your decisions and answers for you while you’re away.
        </p>
      </div>
      <Reveal className="mt-14">
        <NightScene />
      </Reveal>
      <h3 className="mt-16 type-title">What else your Bobbin does</h3>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {MORE.map(({ title, color, art }, i) => (
          <Reveal key={title} order={i}>
            <div className="flex h-full flex-col overflow-hidden rounded-card border">
              <div className="relative isolate grid h-52 place-items-center overflow-hidden px-6">
                <CardWash color={color} seed={i + 4} />
                {art}
              </div>
              <div className="border-t px-6 py-5">
                <p className="type-heading">{title}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
