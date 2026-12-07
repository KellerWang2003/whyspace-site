// The plans on the pricing page (Keller, Dec 7): Free, Pro and Teams. Pro is $25 for each member a month, Teams $35,
// and paying for a year takes 20% off. Every plan keeps the team's decisions in one place, with a Bobbin for every
// member; the paid plans add the premium features (clash detection, Slack) and more AI credits, and Teams adds what
// a bigger team needs (single sign-on, priority support, invoices). The credits are the app's (Settings › Plan): 300
// a month for a Free workspace, 600 for each Pro member, 1,000 for each Teams member.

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

/** What changes from plan to plan (the AI credits are in each card's list already). */
export const DIFFERENT: { name: string; on: Record<PlanId, boolean> }[] = [
  { name: "Clash detection", on: { free: false, pro: true, teams: true } },
  { name: "Slack integration", on: { free: false, pro: true, teams: true } },
  { name: "Single sign-on", on: { free: false, pro: false, teams: true } },
  { name: "Priority support", on: { free: false, pro: false, teams: true } },
  { name: "Pay by invoice", on: { free: false, pro: false, teams: true } },
]
