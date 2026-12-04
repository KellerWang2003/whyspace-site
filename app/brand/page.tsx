import type { Metadata } from "next"
import { WhyspaceIcon, WhyspaceLockup } from "@/components/brand/logo"
import { PageHero, PageShell, Prose, Section, Visual } from "@/components/mid"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Brand and press · Whyspace" }

export default function BrandPage() {
  return (
    <PageShell>
      <PageHero title="Brand and press" />
      <Section className="grid gap-4 pt-0 md:grid-cols-2">
        <div className="flex flex-col items-center gap-6 rounded-xl border p-10">
          <WhyspaceLockup className="w-56" />
          <Button variant="outline" disabled>Download the logo</Button>
        </div>
        <div className="flex flex-col items-center gap-6 rounded-xl border p-10">
          <WhyspaceIcon className="size-24" />
          <Button variant="outline" disabled>Download the icon</Button>
        </div>
        <Visual label="Product screenshots" />
        <Visual label="Team photo" />
      </Section>
      <Section tone="layer">
        <Prose>
          <h2>About Whyspace</h2>
          <p>
            Whyspace turns everyday chats with AI into one source of truth for your team. It saves what your team
            decides, keeps every agent working from it, and gives each person a Bobbin that answers teammates for them.
          </p>
        </Prose>
      </Section>
    </PageShell>
  )
}
