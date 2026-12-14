import type { WashColor } from "@/components/brand/paint"

// A generic product team's decisions: never our own projects or people. The same eight are the newest decisions
// in the app's screenshots (public/app-shots), so a card and its row in the app say the same thing.
export type StoryDecision = { title: string; said: string; role: string; tool: string; color: WashColor }

export const DECISIONS: StoryDecision[] = [
  { title: "Launch the beta on March 3", said: "Okay, let's lock March 3 for the beta and tell the team.", role: "PM", tool: "Claude", color: "sky" },
  { title: "Sign-up asks for email only", said: "Email only at sign-up for now. Phone numbers can wait.", role: "PM", tool: "ChatGPT", color: "apricot" },
  { title: "Ship onboarding before search", said: "Onboarding goes first, then search right after we ship.", role: "PM", tool: "Gemini", color: "leaf" },
  { title: "Use the new payments API", said: "Go with the new payments API instead of the old one.", role: "Engineer", tool: "Codex", color: "lavender" },
  { title: "The free plan keeps three projects", said: "The free plan stays at three projects, no more.", role: "Marketer", tool: "Perplexity", color: "rose" },
  { title: "Put pricing in the main nav", said: "Yes, pricing goes in the nav, where people look first.", role: "Marketer", tool: "Gemini", color: "apricot" },
  { title: "Leave dark mode for later", said: "Dark mode can wait until after we launch the beta.", role: "Designer", tool: "Claude", color: "lavender" },
  { title: "Retry a failed payment twice", said: "Retry a failed payment twice, then we email them.", role: "Engineer", tool: "Perplexity", color: "leaf" },
]
