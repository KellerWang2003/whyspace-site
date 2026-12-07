import type { Metadata } from "next"
import type { WashColor } from "@/components/brand/paint"
import type { Shot } from "@/components/story/app-shot"
import type { Near } from "@/components/story/fit"
import type { CardData } from "@/components/story/page-kit"
import type { Snippet } from "@/components/story/tool-snippet"
import type { Qa } from "@/lib/site"

// What each product and solution page says and shows (components/feature-page.tsx lays them out). Pictures are
// real screenshots of the app with a generic team (public/app-shots; sizes in the app's own pixels), and Whyspace
// inside another AI tool is drawn as on the homepage. Never our own projects or people.

/** A page's first picture: a whole window of the app (with two AI tools working from it `beside` it), a dialog
    of it, or the night Bobbin answers in. */
export type FirstPicture = { window: Shot; alt: string; beside?: [Snippet, Snippet] } | { dialog: string; w: number; h: number; alt: string; near?: Near } | { night: true }

export type FeaturePageData = {
  name: string
  color: WashColor
  title: string
  line: string
  first: FirstPicture
  /** The strip of AI tools under the first picture. */
  tools?: boolean
  cards: CardData[]
  faq: Qa[]
  /** The line on the card that closes the page. */
  closing?: string
}

export const pageMeta = (p: FeaturePageData): Metadata => ({ title: `${p.name} · Whyspace`, description: p.line })

// The pictures the cards share.
const shot = (name: string, w: number, h: number, alt: string) => ({ shot: name, w, h, alt })
const ASK = shot("bobbin-ask", 648, 540, "Whyspace: asking your Bobbin why sign-up only asks for an email. It answers from the decision, and shows it.")
const LOGS = shot("bobbin-logs", 672, 560, "Whyspace: you say where pricing goes in a team chat, and your Bobbin logs it as a decision under your message.")
const CATCH_UP = shot("bobbin-catchup", 636, 530, "Whyspace: a project's Home, where your Bobbin sums up what changed since you were last there.")
const SETTINGS = shot("bobbin-settings", 672, 560, "Whyspace settings: your Bobbin can answer from your decisions, draft a reply for you, or stay off.")
const DOC = shot("home-panel", 380, 560, "Whyspace: a project's short doc on where it stands, above its newest decisions.")
const COLUMN = shot("board-column", 336, 440, "Whyspace: one project on the Projects overview, with what needs you, who's on what and what changed today.")
const ALL = shot("all-projects", 648, 540, "Whyspace: all your projects, each with its own painted cover, and a pin on the ones you use most.")
const HISTORY = shot("decision-window", 672, 560, "Whyspace: a decision with its why and its history: who changed it, and through which AI tool.")
const FILES = shot("artifacts-shelf", 456, 560, "Whyspace: a project's research, brand and design files, each kept with the thread it belongs to.")

// Whyspace inside an AI tool. The decisions are the generic team's, the same ones the screenshots show.
const snippet = (tool: string, who: string, did: Snippet["did"], ask: string, answer: string): Snippet => ({ tool, who, did, ask, answer })
const said = (...args: Parameters<typeof snippet>) => ({ snippet: snippet(...args) })
const LOGGED = said("ChatGPT", "Product manager", "logged", "Email only at sign-up. Phone can wait.", "Logged. Sign-up asks for email only.")
const CLASH = said("Codex", "Engineer", "clash", "Add a phone number field to sign-up.", "Before I do: your team decided sign-up asks for email only. Change that, or keep it?")

export const BOBBIN: FeaturePageData = {
  name: "Bobbin",
  color: "lavender",
  title: "Meet Bobbin, your own AI teammate.",
  line: "Everyone on your team gets one. Yours learns from every decision you make, and answers teammates while you’re offline.",
  first: { window: "chats", alt: "Whyspace: a teammate asks you a question late at night, and your Bobbin answers it from a decision you made." },
  cards: [
    { title: "Ask it about any project.", line: "It answers from the decisions and docs you can see.", picture: ASK },
    { title: "It logs decisions as you chat.", line: "Say it once, and it’s saved for the team.", picture: LOGS },
    { title: "It catches you up.", line: "It tells you what changed in a project since you last looked.", picture: CATCH_UP },
    { title: "You choose how much it does.", line: "It can answer for you, draft a reply for you to send, or stay off.", picture: SETTINGS },
  ],
  faq: [
    { q: "Does my Bobbin pretend to be me?", a: "No. It always answers as your Bobbin, and it shows the decision its answer comes from." },
    { q: "What if it doesn’t know the answer?", a: "It passes the question to you, and you answer when you’re back." },
    { q: "What can it answer from?", a: "Only decisions you made, in projects that you and the person asking share." },
  ],
  closing: "Give everyone on your team a Bobbin.",
}

export const PROJECTS: FeaturePageData = {
  name: "Projects",
  color: "apricot",
  title: "Keep up with every project, and every agent.",
  line: "See what changed, what needs you and who’s on what, across all your projects.",
  first: { window: "board", alt: "Whyspace: the Projects overview, with what changed today in each project." },
  cards: [
    { title: "Catch up in two sentences.", line: "Each project tells you what changed since you last looked.", picture: CATCH_UP },
    { title: "Every project knows where it stands.", line: "A short doc on what the work is for and what’s still open, kept current for you.", picture: DOC },
    { title: "See who’s on what.", line: "What each teammate and their agents are working on right now.", picture: COLUMN },
    { title: "All your projects, one click away.", line: "Pin the ones you’re in every day.", picture: ALL },
  ],
  faq: [
    { q: "Is Whyspace a project management tool?", a: "It keeps your projects, threads and tasks in one place, with your team’s decisions at the center." },
    { q: "Who can see a project?", a: "Members see every project. Someone invited to one project sees only that one." },
    { q: "Who writes a project’s doc?", a: "Whyspace writes it, and anyone in the project can edit it." },
  ],
  closing: "See every project at a glance.",
}

export const DECISIONS: FeaturePageData = {
  name: "Decisions",
  color: "sky",
  title: "One source of truth for every teammate and agent.",
  line: "Whyspace saves what your team decides, wherever you decide it, and every agent works from it.",
  first: { window: "decisions", alt: "Whyspace: every decision of a project in one table." },
  cards: [
    { title: "Saved as you chat.", line: "Decide something in any AI tool, and it’s logged for your team.", picture: LOGGED },
    { title: "From team chats too.", line: "Settle it with a teammate, and your Bobbin logs it under your message.", picture: LOGS },
    { title: "Your AI stops before a clash.", line: "When new work goes against a decision, it stops and asks first.", picture: CLASH },
    { title: "Every version is kept.", line: "See who changed a decision and with which AI tool, and bring any version back.", picture: HISTORY },
  ],
  faq: [
    { q: "Do I have to write down why?", a: "No. The why is optional, and Whyspace fills it in only from what was said." },
    { q: "Who decides what counts as a clash?", a: "Whyspace does. It reads each new decision against the ones your team already made." },
    { q: "Can I undo a change?", a: "Yes. Every version is kept, and you can bring any of them back." },
  ],
  closing: "Keep every decision in one place.",
}

export const AI_TOOLS: FeaturePageData = {
  name: "AI tools",
  color: "rose",
  title: "Works with the AI tools your team already uses.",
  line: "Connect once, and every chat can read and save your team’s decisions.",
  // A phone shows the list of tools and their buttons, without the settings' own nav.
  first: { dialog: "connectors", w: 1104, h: 664, alt: "Whyspace settings: a Connect button beside each AI tool.", near: { x: 352, w: 640 } },
  tools: true,
  cards: [
    {
      title: "Your AI reads what your team decided.",
      line: "Before it advises you, it checks your team’s decisions.",
      picture: said("Gemini", "Marketer", "read", "Draft the launch email.", "The beta launches March 3, so I’ll schedule it for that morning."),
    },
    {
      title: "It logs what you decide.",
      line: "Say it in the chat, and your team has it.",
      picture: said("Claude", "Product manager", "logged", "Okay, let’s lock March 3 for the beta.", "Logged. The beta launches on March 3."),
    },
    {
      title: "It saves your docs too.",
      line: "Finish a doc in the chat, and your team gets the newest version.",
      picture: said("ChatGPT", "Designer", "saved", "Save this as the onboarding spec.", "Saved to Mobile app. Your team has the newest version."),
    },
  ],
  faq: [
    { q: "Which AI tools work with Whyspace?", a: "Claude, ChatGPT, Codex, Gemini, Grok, Perplexity and GitHub Copilot." },
    { q: "What can a connected tool see?", a: "Only your team’s decisions and docs, in the projects you’re part of." },
    { q: "Can I disconnect a tool?", a: "Yes, from Settings, at any time." },
  ],
}

export const PRODUCT_TEAMS: FeaturePageData = {
  name: "Product teams",
  color: "sky",
  title: "For product teams who build with AI every day.",
  line: "Every decision and every doc in one place your whole team and every agent can read.",
  first: { window: "home", alt: "Whyspace: a project's Home, with its newest decisions on the right." },
  cards: [
    {
      title: "Agents build what you decided.",
      line: "Coding and writing agents read your team’s decisions before they start.",
      picture: said("Codex", "Engineer", "read", "Build the sign-up form.", "Your team decided sign-up asks for email only, so I’ll leave out the phone field."),
    },
    { title: "Handoffs carry the why.", line: "Whoever picks up the work sees what was decided and what’s still open.", picture: DOC },
    { title: "Nothing gets lost in a change.", line: "See who changed a decision, and bring any version back.", picture: HISTORY },
  ],
  faq: [
    { q: "What kind of team is Whyspace for?", a: "Small product teams, where everyone works with AI tools every day." },
    { q: "Does it replace our project tool?", a: "It can, or it can work beside the tools you already use." },
  ],
  closing: "Keep your whole team building from the same decisions.",
}

export const DESIGN_TEAMS: FeaturePageData = {
  name: "Design teams",
  color: "rose",
  title: "For design teams who decide in many tools.",
  line: "Decisions made in chats, files and reviews end up in one place, and every agent works from them.",
  first: {
    window: "decisions",
    alt: "Whyspace: every decision of a project in one table.",
    beside: [
      snippet("Grok", "Designer", "logged", "Dark mode can wait until after launch.", "Logged. Dark mode is left for later."),
      snippet("Claude", "Engineer", "clash", "Add a dark theme to settings.", "Before I do: your team decided to leave dark mode for later. Change that, or keep it?"),
    ],
  },
  cards: [
    { title: "Reviews end with decisions, not notes.", line: "What a review settles is logged right under the message.", picture: LOGS },
    { title: "Files stay with the work.", line: "Figma files, prototypes and research sit with the thread they belong to.", picture: FILES },
    { title: "Every change is kept.", line: "See who changed a decision, and bring any version back.", picture: HISTORY },
  ],
  faq: [
    { q: "Does it work with Figma?", a: "Yes. Add a Figma file as a link, and it sits with the thread it belongs to." },
    { q: "Can clients see our work?", a: "Invite them to one project, and they see only that project." },
  ],
  closing: "Give every design decision a home.",
}

export const REMOTE_TEAMS: FeaturePageData = {
  name: "Teams across time zones",
  color: "apricot",
  title: "For teams who are never all online at once.",
  line: "Your Bobbin answers teammates while you sleep, so work keeps moving.",
  first: { night: true },
  cards: [
    { title: "Wake up to two sentences.", line: "Each project tells you what changed while you were away.", picture: CATCH_UP },
    { title: "See what moved overnight.", line: "What needs you and who’s on what, in every project.", picture: COLUMN },
    { title: "You choose how much it does.", line: "Your Bobbin can answer for you, draft a reply for you to send, or stay off.", picture: SETTINGS },
  ],
  faq: [
    { q: "What if my Bobbin can’t answer?", a: "It passes the question to you, and you answer when you’re back." },
    { q: "Can I see what my Bobbin said?", a: "Yes. Every answer it gave for you is listed in your chats." },
  ],
  closing: "Keep your team running 24/7.",
}
