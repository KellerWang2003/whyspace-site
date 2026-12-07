import type { WashColor } from "@/components/brand/paint"

// A generic product team's decisions: never our own projects or people. The same eight are the newest decisions
// in the app's screenshots (public/app-shots), so a card and its row in the app say the same thing.
export type StoryDecision = { title: string; said: string; role: string; tool: string; color: WashColor }

export const DECISIONS: StoryDecision[] = [
  { title: "Launch the beta on March 3", said: "Okay, let's lock March 3 for the beta.", role: "PM", tool: "Claude", color: "sky" },
  { title: "Sign-up asks for email only", said: "Email only at sign-up. Phone can wait.", role: "PM", tool: "ChatGPT", color: "apricot" },
  { title: "Ship onboarding before search", said: "Onboarding goes first, then search.", role: "PM", tool: "Gemini", color: "leaf" },
  { title: "Use the new payments API", said: "Go with the new payments API.", role: "Engineer", tool: "Codex", color: "lavender" },
  { title: "The free plan keeps three projects", said: "Free stays at three projects.", role: "Marketer", tool: "Perplexity", color: "rose" },
  { title: "Put pricing in the main nav", said: "Yes, pricing belongs in the nav.", role: "Marketer", tool: "Claude", color: "apricot" },
  { title: "Leave dark mode for later", said: "Dark mode can wait until after launch.", role: "Designer", tool: "Grok", color: "lavender" },
  { title: "Retry a failed payment twice", said: "Two retries, then we email them.", role: "Engineer", tool: "GitHub Copilot", color: "leaf" },
]
