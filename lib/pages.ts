import type { Metadata } from "next"
import type { Qa } from "@/lib/site"

export type FeaturePageData = {
  name: string
  title: string
  line: string
  heroVisual: string
  blocks: { title: string; line: string; visual: string }[]
  faq: Qa[]
}

export const pageMeta = (p: FeaturePageData): Metadata => ({ title: `${p.name} · Whyspace`, description: p.line })

export const BOBBIN: FeaturePageData = {
  name: "Bobbin",
  title: "Your Bobbin answers for you.",
  line: "Each person gets a Bobbin that knows what they decided, so teammates can ask it instead of waiting.",
  heroVisual: "Your Bobbin's face beside a teammate's question, answered from one of your decisions.",
  blocks: [
    {
      title: "It covers the hours you're offline.",
      line: "When a teammate in another time zone asks you something, your Bobbin answers from what you decided.",
      visual: "A 24-hour band with your Bobbin answering at three points while you're offline.",
    },
    {
      title: "It only answers from what you decided.",
      line: "Every answer says which decision it comes from. Anything else goes to you.",
      visual: "Your Bobbin answering one question and passing another to you: \"I'll pass this to them.\"",
    },
    {
      title: "It drafts your reply when you'd rather send it yourself.",
      line: "Choose whether your Bobbin answers, drafts for you, or stays off.",
      visual: "Settings › Bobbin with Answer from my decisions, Draft for me and Off.",
    },
    {
      title: "It logs decisions from your chats.",
      line: "Mention @Bobbin in a chat and what was decided is logged in your name.",
      visual: "A chat message with \"Logged by your Bobbin\" under it.",
    },
  ],
  faq: [
    { q: "Does my Bobbin pretend to be me?", a: "No. It always speaks as your Bobbin, and it names you." },
    { q: "Can I turn it off?", a: "Yes. Settings › Bobbin has Answer, Draft and Off." },
    { q: "What can it see?", a: "Only the decisions in projects that you, the asker and everyone in the chat share." },
  ],
}

export const PROJECTS: FeaturePageData = {
  name: "Projects",
  title: "See every project at a glance.",
  line: "Projects, threads and knots in one place, with a short doc that says where each one stands.",
  heroVisual: "All projects, where each card shows its two-sentence update and who's on it.",
  blocks: [
    {
      title: "Today shows what needs you.",
      line: "Everything waiting on you, from every project, in one list.",
      visual: "Today, with Needs you rows tagged by project color.",
    },
    {
      title: "Every project knows where it stands.",
      line: "Whyspace writes a short doc for each project and thread, and keeps it current as the work changes.",
      visual: "The context doc card on a project's Home, cut to four lines with Show all.",
    },
    {
      title: "Catch up in two sentences.",
      line: "Home tells you what changed since you were last there.",
      visual: "Latest updates on a project's Home, with two sentences and the faces behind them.",
    },
    {
      title: "Threads and knots keep the work moving.",
      line: "Split a project into threads, and track the knots in each one.",
      visual: "A thread page with its decisions, artifacts and knots.",
    },
  ],
  faq: [
    { q: "Is this a full project tool?", a: "It covers projects, threads and knots, with decisions at the center." },
    { q: "Who can see a project?", a: "Members see every project. People invited to one project see only that one." },
    { q: "Who writes the context doc?", a: "Whyspace writes it, and anyone in the project can edit it." },
  ],
}

export const DECISIONS: FeaturePageData = {
  name: "Decisions",
  title: "One source of truth for every teammate and agent.",
  line: "Whyspace saves what your team decides, wherever you decide it, and keeps every agent working from it.",
  heroVisual: "Three agents' chat windows around one decision card, joined by a painted thread.",
  blocks: [
    {
      title: "Decisions are saved as you chat.",
      line: "Decide something in a chat with AI or with a teammate, and it's saved with what was said.",
      visual: "An AI chat where a decision gets saved, and its card appears in Decisions.",
    },
    {
      title: "Your AI stops before a clash.",
      line: "When new work goes against something your team decided, your AI stops and asks first.",
      visual: "An AI chat where the agent stops and shows the decision, with Use theirs, Keep mine and Ask why.",
    },
    {
      title: "Every version is kept.",
      line: "See who changed a decision and with which AI tool, and bring any version back.",
      visual: "A decision's history with names and AI tool logos.",
    },
    {
      title: "Docs stay current for every agent.",
      line: "When someone changes a doc, the next agent reads the newest version.",
      visual: "An artifact with its versions panel open on the right.",
    },
  ],
  faq: [
    { q: "Do I have to write down the why?", a: "No. The why is optional, and it's filled only from what was said." },
    { q: "What counts as a clash?", a: "Whyspace decides, by reading the new decision against the ones your team already made." },
    { q: "Can I undo a change?", a: "Yes. Every version is kept, and any of them can be brought back." },
  ],
}

export const AI_TOOLS: FeaturePageData = {
  name: "AI tools",
  title: "Works with the AI tools your team already uses.",
  line: "Connect once, and every chat with AI can read and save your team's decisions.",
  heroVisual: "A row of AI tool logos, each joined to Whyspace by a painted thread.",
  blocks: [
    {
      title: "Connect in a minute.",
      line: "Paste one address into your AI tool's connectors and allow it.",
      visual: "The three steps: copy the address, paste it in your AI tool, allow it in Whyspace.",
    },
    {
      title: "Your AI works from your decisions.",
      line: "Before it advises you, it checks what your team decided.",
      visual: "An AI chat that cites a team decision in its answer.",
    },
    {
      title: "It saves decisions and docs for you.",
      line: "When you decide something, your AI logs it. When you finish a doc, it saves it to the project.",
      visual: "An AI chat with a \"Saved to Whyspace\" line under the reply.",
    },
  ],
  faq: [
    { q: "Which AI tools work?", a: "Every AI tool that supports MCP connectors, like Claude, ChatGPT and Cursor." },
    { q: "Can I disconnect a tool?", a: "Yes, from Settings › Connectors at any time." },
    { q: "What can a connected tool reach?", a: "Only Whyspace's decision and doc tools, and only in projects you're part of." },
  ],
}

export const PRODUCT_TEAMS: FeaturePageData = {
  name: "Product teams",
  title: "For product teams who build with AI every day.",
  line: "Keep every spec, choice and change in one place your whole team and every agent can read.",
  heroVisual: "A product team's project Home with decisions, threads and Latest updates.",
  blocks: [
    {
      title: "Specs and decisions stay together.",
      line: "Every decision links to the docs it shaped.",
      visual: "A decision card linked to the spec it changed.",
    },
    {
      title: "Handoffs carry the why.",
      line: "Whoever picks up the work sees what was decided and what's still open.",
      visual: "A thread's context doc with what's decided and what's open.",
    },
    {
      title: "Agents build what you decided.",
      line: "Coding and writing agents read your decisions before they start.",
      visual: "An agent's chat checking a team decision before it writes code.",
    },
  ],
  faq: [
    { q: "How big a team is this for?", a: "Small product teams, usually two to fifteen people." },
    { q: "Does it replace our project tool?", a: "It can, or it can sit beside the tools you already use." },
  ],
}

export const DESIGN_TEAMS: FeaturePageData = {
  name: "Design teams",
  title: "For design teams who decide in many tools.",
  line: "Design decisions made in Figma, chats and reviews end up in one place, and every agent works from them.",
  heroVisual: "A design decision card with its Figma link and the chat it came from.",
  blocks: [
    {
      title: "Every design decision has a home.",
      line: "Color, type and flow decisions are saved where the whole team can find them.",
      visual: "Decisions filtered to one design thread.",
    },
    {
      title: "Reviews end with decisions, not notes.",
      line: "What a review settled is logged, so nobody argues it again next week.",
      visual: "A chat after a review with two decisions logged under it.",
    },
    {
      title: "Agents follow the design system.",
      line: "When an agent writes UI, it checks your design decisions first.",
      visual: "An AI chat that stops on a clash with a color decision.",
    },
  ],
  faq: [
    { q: "Does it work with Figma?", a: "Figma files can be saved as links on any project or thread." },
    { q: "Can clients see our work?", a: "Invite them to one project, and they'll see only that project." },
  ],
}

export const REMOTE_TEAMS: FeaturePageData = {
  name: "Teams across time zones",
  title: "For teams who are never all online at once.",
  line: "Your Bobbin answers teammates while you sleep, so work keeps moving between time zones.",
  heroVisual: "A world map with three teammates, and Bobbins answering across the night side.",
  blocks: [
    {
      title: "No more waiting a day for an answer.",
      line: "Teammates ask your Bobbin, and it answers from what you decided.",
      visual: "A message sent at 10 AM in one city, answered by a Bobbin at 2 AM in another.",
    },
    {
      title: "Wake up to two sentences, not two hundred messages.",
      line: "Home tells you what changed while you were away.",
      visual: "A long scroll of chat messages folding into Latest updates.",
    },
    {
      title: "Fewer meetings to stay aligned.",
      line: "Decisions live in one place, so there's less to sync on.",
      visual: "A calendar with the sync meetings faded out.",
    },
  ],
  faq: [
    { q: "What if my Bobbin can't answer?", a: "It passes the question to you, and you answer when you're back." },
    { q: "Can I see what my Bobbin said?", a: "Yes. Everything it answered is listed for you." },
  ],
}
