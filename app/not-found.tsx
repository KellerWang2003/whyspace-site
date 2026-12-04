import Link from "next/link"
import { PageShell, Section, Visual } from "@/components/mid"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <PageShell>
      <Section className="flex flex-col items-center pt-20 text-center sm:pt-28">
        <Visual className="max-w-md" label="A painted thread with a loose end" />
        <h1 className="mt-10 type-display">This page isn&apos;t here.</h1>
        <Button size="lg" className="mt-8 px-5" nativeButton={false} render={<Link href="/" />}>
          Go home
        </Button>
      </Section>
    </PageShell>
  )
}
