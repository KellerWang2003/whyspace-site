// One layout for every product and solution page, like Notion's product pages: a hero, three or four
// feature blocks with a visual each, a quote, a short FAQ and the closing buttons.
import { ClosingBand, CtaButtons, FaqList, PageHero, PageShell, Quote, Section, SectionTitle, Visual } from "@/components/mid"
import type { FeaturePageData } from "@/lib/pages"

export function FeaturePage({ page }: { page: FeaturePageData }) {
  return (
    <PageShell>
      <PageHero title={page.title} line={page.line}>
        <CtaButtons center className="mt-10" />
        <Visual className="mt-16" label={page.heroVisual} />
      </PageHero>
      {page.blocks.map((b, i) => (
        <Section
          key={b.title}
          tone={i % 2 === 0 ? "layer" : "paper"}
          className="grid items-center gap-12 lg:grid-cols-2"
        >
          <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
            <SectionTitle title={b.title} line={b.line} />
          </div>
          <Visual label={b.visual} />
        </Section>
      ))}
      <Section className="py-16 sm:py-20">
        <Quote />
      </Section>
      <Section tone="layer" className="grid gap-12 lg:grid-cols-3">
        <SectionTitle title="Questions" />
        <div className="lg:col-span-2">
          <FaqList items={page.faq} />
        </div>
      </Section>
      <ClosingBand />
    </PageShell>
  )
}
