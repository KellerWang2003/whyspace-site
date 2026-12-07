// The site's map: every page, how the nav and footer group them. Mid-fidelity, so most pages are
// mocks; `now` says which (Live, Mock, Needs real text, Later), matching the planning doc.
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

export const NAV: (NavGroup | NavLink)[] = [
  { label: "Product", links: PRODUCT },
  { label: "Solutions", links: SOLUTIONS },
  { href: "/pricing", label: "Pricing" },
  { label: "Resources", links: RESOURCES },
]

export const FOOTER: NavGroup[] = [
  { label: "Product", links: [...PRODUCT, { href: "/pricing", label: "Pricing" }] },
  { label: "Solutions", links: SOLUTIONS },
  {
    label: "Resources",
    links: [
      ...RESOURCES,
      { href: "/help/connect", label: "Connect AI tools" },
      { href: "/support", label: "Support" },
      { href: "/brand", label: "Brand and press" },
      { href: "/status", label: "Status" },
    ],
  },
  {
    label: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/careers", label: "Careers" },
      { href: "/contact", label: "Contact" },
      { href: "/demo", label: "Request a demo" },
    ],
  },
  {
    label: "Trust and legal",
    links: [
      { href: "/security", label: "Security" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/subprocessors", label: "Subprocessors" },
    ],
  },
]

export type Qa = { q: string; a: string }

export const HOME_FAQ: Qa[] = [
  {
    q: "How is Whyspace different from Notion?",
    a: "Notion keeps your team’s documents. Whyspace keeps what your team decided, saves it as you chat with AI, and makes sure every agent works from it.",
  },
  {
    q: "What does my AI see?",
    a: "Only the decisions and docs in projects you’re part of. Whyspace’s access rules decide what any agent can read.",
  },
  {
    q: "Which AI tools work with Whyspace?",
    a: "Claude, ChatGPT, Codex, Gemini, Grok, Perplexity and GitHub Copilot.",
  },
  {
    q: "What if my Bobbin gets something wrong?",
    a: "Your Bobbin only answers from decisions you made, and says which one. Anything else goes to you.",
  },
  {
    q: "Is my data used to train AI models?",
    a: "No. We don’t use your data to train AI models.",
  },
  {
    q: "What does it cost?",
    a: "Whyspace is free to start. Every plan has every feature, and Pro adds more AI credits.",
  },
]
