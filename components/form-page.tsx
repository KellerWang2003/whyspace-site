import { Field, PageShell, Section } from "@/components/mid"
import { Button } from "@/components/ui/button"

// A form page: the title and line on the left, the form on the right. Forms don't send anything yet.
export function FormPage({
  title,
  line,
  fields,
  submit,
}: {
  title: string
  line?: string
  fields: React.ComponentProps<typeof Field>[]
  submit: string
}) {
  return (
    <PageShell>
      <Section className="grid gap-12 pt-20 sm:pt-28 lg:grid-cols-2">
        <div>
          <h1 className="type-display text-balance sm:type-hero">{title}</h1>
          {line && <p className="mt-6 max-w-md type-prose text-muted-foreground">{line}</p>}
        </div>
        <form className="space-y-5 rounded-xl border p-6">
          {fields.map((f) => (
            <Field key={f.label} {...f} />
          ))}
          <Button type="button" size="lg" className="w-full">
            {submit}
          </Button>
        </form>
      </Section>
    </PageShell>
  )
}
