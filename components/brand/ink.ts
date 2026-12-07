// The illustration kit's inks (whyspace-app components/brand/illo/kit.tsx INK) and the one thread color.
// Painted art keeps its own colors. Kept out of paint.tsx so server components can read it.
export const INK = {
  leaf: "#7a9a4a",
  olive: "#5f7a3a",
  forest: "#3F4A2A",
  apricot: "#f1b348",
  rose: "#e07aa0",
  sky: "#6fa6d4",
  lavender: "#9c88cb",
  card: "#F3EBDC",
  wood: "#d9b88e",
} as const

/** The thread: always this one green, whatever it carries (Keller, Dec 6). The sign-in art's line and badge
    lanyard are the same thread. */
export const THREAD = "#4F6239"

/** Card colors for things a thread carries: pale painted paper, so the thread stays the strongest line. */
export const CARD = {
  paper: INK.card,
  apricot: "#f8dca0",
  sky: "#cfe3f1",
  rose: "#f6d3df",
  peach: "#f9dcc0",
  leaf: "#dbe8c6",
} as const
export type CardColor = keyof typeof CARD
