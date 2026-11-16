import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col items-center px-6 pt-24 pb-32 text-center sm:pt-32">
        <h1 className="max-w-3xl type-display text-balance sm:type-hero">
          Decide once. Everyone stays aligned.
        </h1>
        <p className="mt-6 max-w-xl type-prose text-balance text-muted-foreground">
          Whyspace remembers what your team decided and why, so everyone, including their AI tools, stays on
          the same page.
        </p>
        <Button size="lg" className="mt-10 px-5" nativeButton={false} render={<Link href="/download" />}>
          Download
        </Button>
      </main>
    </>
  )
}
