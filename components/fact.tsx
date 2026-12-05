import { FACTS, FACT_BLANKS, type FactName } from "@/lib/facts"

// A fact from lib/facts.ts, or a marked blank while it's missing, so a draft never guesses one.
function Blank({ name }: { name: FactName }) {
  return (
    <mark className="rounded-sm border border-dashed border-muted-foreground bg-muted px-1.5 text-muted-foreground">
      {FACT_BLANKS[name]}
    </mark>
  )
}

export function Fact({ name }: { name: Exclude<FactName, "email"> }) {
  const value = FACTS[name]
  return value ? <>{value}</> : <Blank name={name} />
}

/** The contact address as a link, with a subject when one helps. */
export function Email({ subject }: { subject?: string }) {
  const email = FACTS.email
  if (!email) return <Blank name="email" />
  const href = `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`
  return (
    <a href={href} className="underline underline-offset-4">
      {email}
    </a>
  )
}

/** A mailto link to the contact address, for buttons. Null while the address is missing. */
export function mailto(subject?: string): string | null {
  if (!FACTS.email) return null
  return `mailto:${FACTS.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`
}
