import type { ReactNode } from "react"
import { NavRoom, StoryNav } from "@/components/story/nav"
import { UPDATED } from "@/lib/facts"

// Long reading text: the privacy policy, the terms and the help pages. Headings, paragraphs, lists
// and tables inside take the theme's type roles from here, so the pages stay plain markup.
const PROSE = [
  "mt-4",
  "[&_h2]:mt-14 [&_h2]:type-title [&_h2]:text-balance",
  "[&_h3]:mt-8 [&_h3]:type-prose [&_h3]:font-medium",
  "[&_p]:mt-4 [&_p]:type-prose",
  "[&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6",
  "[&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6",
  "[&_li]:type-prose [&_li]:marker:text-muted-foreground",
  "[&_p_a]:underline [&_p_a]:underline-offset-4 [&_li_a]:underline [&_li_a]:underline-offset-4",
  "[&_strong]:font-medium",
].join(" ")

export function DocPage({
  title,
  updated = false,
  children,
}: {
  title: string
  /** Show the day the page last changed, as legal pages do. */
  updated?: boolean
  children: ReactNode
}) {
  return (
    <>
      <StoryNav />
      <main className="mx-auto w-full max-w-2xl flex-1 px-6 pt-24 pb-32">
        <NavRoom />
        <h1 className="type-display text-balance">{title}</h1>
        {updated && <p className="mt-3 type-body text-muted-foreground">Last updated {UPDATED}</p>}
        <div className={PROSE}>{children}</div>
      </main>
    </>
  )
}

/** A two-column table in reading text, like who handles what. */
export function DocTable({ head, rows }: { head: [string, string]; rows: [ReactNode, ReactNode][] }) {
  return (
    <div className="mt-6 overflow-hidden rounded-lg border">
      <table className="w-full text-left type-body">
        <thead>
          <tr className="border-b bg-muted">
            <th className="px-4 py-3 font-medium">{head[0]}</th>
            <th className="px-4 py-3 font-medium">{head[1]}</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map(([a, b], i) => (
            <tr key={i} className="align-top">
              <td className="px-4 py-3 font-medium whitespace-nowrap">{a}</td>
              <td className="px-4 py-3 text-muted-foreground">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
