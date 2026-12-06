// "One source of truth": tools feed decisions in on the left, Whyspace holds them in the middle, and
// teammates and tools draw from them on the right. Generic roles only; this page is for the public.
import { Bot, Check, Code, MessageSquare, PenTool, User } from "lucide-react"
import { cn } from "cn"
import { WhyspaceIcon } from "@/components/brand/logo"

type Icon = typeof User

const pc = (v: number, of: number) => `${(v / of) * 100}%`

function Box({ x, y, w, h, W, H, className, children }: { x: number; y: number; w: number; h: number; W: number; H: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("absolute", className)} style={{ left: pc(x, W), top: pc(y, H), width: pc(w, W), height: pc(h, H) }}>
      {children}
    </div>
  )
}


const DECISIONS = {
  "Mobile app": ["Launch the beta on March 3.", "Ship onboarding before search.", "Leave dark mode for later."],
  Website: ["Keep the free plan.", "Put pricing in the main nav.", "Write the docs in plain English."],
}


function Pill({ icon: Icon, name, line, tone }: { icon: Icon; name: string; line: string; tone?: "alert" | "done" }) {
  return (
    <div className="flex size-full items-center gap-3 rounded-full border bg-background pr-5 pl-2">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
        <Icon strokeWidth={1.5} className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate type-body font-medium">{name}</span>
        <span className={cn("flex items-center gap-1 whitespace-nowrap type-body", tone === "alert" ? "text-destructive" : "text-muted-foreground")}>
          {tone === "done" && <Check strokeWidth={2} className="size-3.5 text-primary" />}
          {line}
        </span>
      </span>
    </div>
  )
}


type Spoke = [Icon, string, string, ("alert" | "done")?]
const IN: Spoke[] = [
  [MessageSquare, "Designer's AI chat", "Logged: launch on March 3"],
  [Code, "Engineer's coding agent", "Logged: use the new API"],
  [MessageSquare, "PM's AI chat", "Logged: keep the free plan"],
  [Bot, "Team chat, via your Bobbin", "Logged: onboarding first"],
]
const OUT: Spoke[] = [
  [Code, "Engineer's coding agent", "Building for March 3", "done"],
  [PenTool, "Marketer's AI chat", "Writing the March 3 post", "done"],
  [User, "A teammate asks your Bobbin", "Answered at 2 AM", "done"],
  [MessageSquare, "Designer's AI chat", "Asked before moving the date", "alert"],
]

/* Dotted lines that end in an arrow, with a dot running the way things flow. */
function Flow({ W, H, paths }: { W: number; H: number; paths: string[] }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden>
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1 L9 5 L1 9" fill="none" stroke="currentColor" strokeWidth={1.5} className="text-muted-foreground" />
        </marker>
      </defs>
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray="2 5" strokeLinecap="round" markerEnd="url(#arrow)" className="text-muted-foreground/60" />
          <circle r={4} className="fill-primary">
            <animateMotion dur="2.4s" begin={`-${(i * 0.6) % 2.4}s`} repeatCount="indefinite" path={d} />
          </circle>
        </g>
      ))}
    </svg>
  )
}

function SideLabel({ x, y, W, H, children, right }: { x: number; y: number; W: number; H: number; children: React.ReactNode; right?: boolean }) {
  return (
    <Box x={x} y={y} w={280} h={30} W={W} H={H} className={cn("type-prose font-medium", right && "text-right")}>
      {children}
    </Box>
  )
}

function DecisionsWindow() {
  return (
    <div className="flex size-full flex-col rounded-2xl border-2 border-foreground bg-background p-6">
      <div className="flex items-center gap-2">
        <WhyspaceIcon className="size-7" />
        <span className="type-prose font-medium">Whyspace</span>
      </div>
      <p className="mt-6 type-title">Your team&apos;s decisions</p>
      <div className="mt-5 space-y-5">
        {Object.entries(DECISIONS).map(([project, list]) => (
          <div key={project}>
            <p className="type-body font-medium">{project}</p>
            <ul className="mt-2 space-y-2">
              {list.slice(0, 3).map((d, i) => (
                <li key={d} className={cn("flex items-baseline gap-2 type-body", !(project === "Mobile app" && i === 0) && "text-muted-foreground")}>
                  <span aria-hidden>●</span>
                  <span className="truncate">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}


/* A · The hub: tools feed decisions in on the left, Whyspace holds them, tools and people draw from it on the right. */
function HubWide() {
  const W = 1104,
    H = 640,
    sheet = { x: 397, y: 60, w: 310, h: 540 },
    pw = 280,
    ph = 64,
    ys = [70, 210, 350, 490]
  const paths = [
    ...ys.map((y, i) => {
      const sx = pw,
        sy = y + ph / 2,
        ex = sheet.x - 4,
        ey = sheet.y + 150 + i * 80,
        mx = (sx + ex) / 2
      return `M${sx + 6} ${sy} C${mx} ${sy} ${mx} ${ey} ${ex} ${ey}`
    }),
    ...ys.map((y, i) => {
      const ex = W - pw - 6,
        ey = y + ph / 2,
        sx = sheet.x + sheet.w,
        sy = sheet.y + 150 + i * 80,
        mx = (sx + ex) / 2
      return `M${sx + 4} ${sy} C${mx} ${sy} ${mx} ${ey} ${ex} ${ey}`
    }),
  ]
  return (
    <div className="relative hidden lg:block" style={{ aspectRatio: `${W} / ${H}` }}>
      <Flow W={W} H={H} paths={paths} />
      <SideLabel x={0} y={20} W={W} H={H}>Feeding in</SideLabel>
      <SideLabel x={W - 280} y={20} W={W} H={H} right>Drawing from</SideLabel>
      {IN.map(([icon, n, l, tone], i) => (
        <Box key={n} x={0} y={ys[i]} w={pw} h={ph} W={W} H={H}>
          <Pill icon={icon} name={n} line={l} tone={tone} />
        </Box>
      ))}
      {OUT.map(([icon, n, l, tone], i) => (
        <Box key={n} x={W - pw} y={ys[i]} w={pw} h={ph} W={W} H={H}>
          <Pill icon={icon} name={n} line={l} tone={tone} />
        </Box>
      ))}
      <Box x={sheet.x} y={sheet.y} w={sheet.w} h={sheet.h} W={W} H={H}>
        <DecisionsWindow />
      </Box>
    </div>
  )
}


/* Below lg the three columns stack: what feeds in, the window, what draws from it. */
function HubNarrow() {
  const column = (title: string, list: Spoke[]) => (
    <div>
      <p className="type-prose font-medium">{title}</p>
      <ul className="mt-4 space-y-3">
        {list.map(([icon, n, l, tone]) => (
          <li key={n} className="h-16">
            <Pill icon={icon} name={n} line={l} tone={tone} />
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <div className="mx-auto max-w-md space-y-10 lg:hidden">
      {column("Feeding in", IN)}
      <div>
        <DecisionsWindow />
      </div>
      {column("Drawing from", OUT)}
    </div>
  )
}

export function SourceOfTruthHub() {
  return (
    <>
      <HubWide />
      <HubNarrow />
    </>
  )
}
