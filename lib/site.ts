// The site's map: every page, and how the nav and footer group them.
export const APP_URL = "https://app.whyspace.app"

export type NavLink = { href: string; label: string }
export type NavGroup = { label: string; links: NavLink[] }

export const PRODUCT: NavLink[] = [
  { href: "/bobbin", label: "Bobbin" },
  { href: "/projects", label: "Projects" },
  { href: "/decisions", label: "Decisions" },
  { href: "/ai-tools", label: "AI tools" },
  { href: "/download", label: "Download" },
]

export const SOLUTIONS: NavLink[] = [
  { href: "/for/product-teams", label: "Product teams" },
  { href: "/for/design-teams", label: "Design teams" },
  { href: "/for/remote-teams", label: "Teams across time zones" },
]

export const RESOURCES: NavLink[] = [
  { href: "/help", label: "Help center" },
  { href: "/faq", label: "FAQ" },
  { href: "/changelog", label: "Changelog" },
  { href: "/blog", label: "Blog" },
]

// Solutions and Resources are out of the nav for now (Keller, Dec 17); the footer still has them.
export const NAV: (NavGroup | NavLink)[] = [
  { label: "Product", links: PRODUCT },
  { href: "/pricing", label: "Pricing" },
  { href: "/vision", label: "Our vision" },
]

export const FOOTER: NavGroup[] = [
  { label: "Product", links: [...PRODUCT, { href: "/pricing", label: "Pricing" }] },
  { label: "Solutions", links: SOLUTIONS },
  {
    label: "Resources",
    links: [
      ...RESOURCES,
      { href: "/support", label: "Support" },
    ],
  },
  {
    label: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/vision", label: "Our vision" },
      { href: "/careers", label: "Careers" },
      { href: "/demo", label: "Request a demo" },
    ],
  },
  {
    label: "Trust and legal",
    links: [
      { href: "/security", label: "Security" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
]

export type Qa = { q: string; a: string }

export const HOME_FAQ: Qa[] = [
  {
    q: "How is Whyspace different from Notion?",
    a: "Notion keeps your documents. Whyspace keeps your decisions, saves them as you chat with AI, and every agent works from them.",
  },
  {
    q: "What does my AI see?",
    a: "Only the decisions and docs in projects you’re part of.",
  },
  {
    q: "Which AI tools work with Whyspace?",
    a: "Claude, ChatGPT, Codex, Gemini, Grok, Perplexity and GitHub Copilot.",
  },
  {
    q: "What if my Bobbin gets something wrong?",
    a: "It only answers from your decisions, and names the one it used. Anything else goes to you.",
  },
  {
    q: "Is my data used to train AI models?",
    a: "No.",
  },
  {
    q: "What does it cost?",
    a: "Whyspace is free to start. Pro adds clash detection, Slack and more AI credits.",
  },
]
