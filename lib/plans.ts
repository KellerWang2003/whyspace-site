// The plans on the pricing page (Keller, Dec 7): Free, Pro and Teams. Pro is $25 for each member a month, Teams
// costs more ($35 until Keller picks its price), and paying for a year takes 20% off. Every plan keeps the team's
// decisions in one place; the paid plans add the premium features (clash detection, Slack) and more AI credits,
// and Teams adds what a bigger team needs. The credits are the app's (Settings › Plan): 300 a month for a Free
// workspace, 600 for each Pro member.

export type Billing = "monthly" | "yearly"
export type PlanId = "free" | "pro" | "teams"

/** How much less each month costs, paid for a year at once. */
export const YEARLY_OFF = 0.2

export type Plan = {
  id: PlanId
  name: string
  line: string
  /** Dollars for each member a month, paid monthly. Yearly is this less YEARLY_OFF. */
  monthly: number
  cta: string
  href: string
  primary?: boolean
  /** What the plan's card lists: the first line says which plan it builds on. */
  includes: string[]
}

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    line: "For a team trying Whyspace on its first projects.",
    monthly: 0,
    cta: "Download",
    href: "/download",
    includes: ["A Bobbin for every member", "Every AI tool you connect", "Projects, threads and tasks", "300 AI credits a month for your workspace"],
  },
  {
    id: "pro",
    name: "Pro",
    line: "For a team that decides things in AI tools every day.",
    monthly: 25,
    cta: "Get Pro",
    href: "app",
    primary: true,
    includes: ["Everything in Free", "Clash detection", "Slack integration", "600 AI credits a month for each member"],
  },
  {
    id: "teams",
    name: "Teams",
    line: "For a bigger team that needs more control.",
    monthly: 35,
    cta: "Get Teams",
    href: "app",
    includes: ["Everything in Pro", "Single sign-on", "Priority support", "1,000 AI credits a month for each member"],
  },
]

/** A plan's price for each member a month. */
export function priceOf(plan: Plan, billing: Billing) {
  return billing === "yearly" ? Math.round(plan.monthly * (1 - YEARLY_OFF)) : plan.monthly
}

/** What every plan has. */
export const SAME = [
  "Decisions logged as you work in your AI tools",
  "Every AI tool you connect",
  "A Bobbin for every member",
  "Projects, threads and tasks",
  "A context doc for every project and thread",
  "Every version of a decision kept",
  "Team chat",
  "GitHub repos and pull requests",
  "People invited to a single project",
  "The Mac app with its overlay, and the web app",
]

/** What changes from plan to plan: true is included, false isn't, and words say how much (`short` on a phone). */
export type Mark = boolean | { long: string; short: string }
export const DIFFERENT: { name: string; marks: Record<PlanId, Mark> }[] = [
  {
    name: "AI credits a month",
    marks: {
      free: { long: "300 for the workspace", short: "300 shared" },
      pro: { long: "600 for each member", short: "600 each" },
      teams: { long: "1,000 for each member", short: "1,000 each" },
    },
  },
  { name: "Clash detection", marks: { free: false, pro: true, teams: true } },
  { name: "Slack integration", marks: { free: false, pro: true, teams: true } },
  { name: "Single sign-on", marks: { free: false, pro: false, teams: true } },
  { name: "Priority support", marks: { free: false, pro: false, teams: true } },
  { name: "Pay by invoice", marks: { free: false, pro: false, teams: true } },
]
