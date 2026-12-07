// Facts the legal and support pages need that only Keller can give. Each null shows as a marked
// blank on the page (components/fact.tsx) until it's filled in here. Never guess one.
export const FACTS = {
  /** Who runs Whyspace: a company's legal name, or a person's name. */
  entity: "Keller Wang" as string | null,
  /** Where people write for support, privacy and security. */
  email: "support@whyspace.app" as string | null,
  /** How soon an account is deleted after someone asks, like "30 days". */
  deleteWithin: "30 days" as string | null,
  /** The youngest age someone can use Whyspace at, like "16". */
  minAge: "13" as string | null,
  /** The state or country whose laws govern the terms, like "the State of New York". */
  law: "the State of California" as string | null,
}

export type FactName = keyof typeof FACTS

/** What the blank says while a fact is missing. */
export const FACT_BLANKS: Record<FactName, string> = {
  entity: "Who runs Whyspace",
  email: "Contact email",
  deleteWithin: "How soon",
  minAge: "Minimum age",
  law: "Governing law",
}

/** The day these pages were last changed. */
export const UPDATED = "December 7, 2026"
