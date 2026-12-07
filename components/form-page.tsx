import { cn } from "cn"
import { CardWash, Wash, type WashColor } from "@/components/brand/paint"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { PAGE } from "@/components/story/layout"
import { NavRoom, StoryNav } from "@/components/story/nav"
import { HERO_SIZE, PagePill } from "@/components/story/page-kit"

export type FormField = { label: string; type?: string; textarea?: boolean; options?: string[] }

// Fields a step taller than the app's, for a page with this much room.
const TALL = "h-11"
const TALL_SELECT = "data-[size=default]:h-11"

function Field({ id, field }: { id: string; field: FormField }) {
  const items = field.options?.map((o) => ({ value: o, label: o }))
  return (
    <div className="grid gap-2">
      <Label htmlFor={items ? undefined : id}>{field.label}</Label>
      {field.textarea ? (
        <Textarea id={id} className="min-h-32" />
      ) : items ? (
        <Select items={items}>
          <SelectTrigger aria-label={field.label} className={cn("w-full", TALL_SELECT)}>
            <SelectValue placeholder="Choose one" />
          </SelectTrigger>
          <SelectContent>
            {items.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : (
        <Input id={id} type={field.type ?? "text"} className={TALL} />
      )}
    </div>
  )
}

/** A form page in the pages' look: the page's name, title and line on the left, the form on the page's color on the
    right. Forms don't send anything yet. */
export function FormPage({
  name,
  color = "leaf",
  title,
  line,
  note,
  fields,
  submit,
}: {
  name: string
  color?: WashColor
  title: string
  line?: string
  /** A second, quieter line under the first, like another way to reach us. */
  note?: React.ReactNode
  fields: FormField[]
  submit: string
}) {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <section className="relative isolate overflow-hidden pb-section">
          <Wash color={color} corner="top-right" seed={name.length + 3} />
          <NavRoom />
          <div className={cn(PAGE, "grid items-start gap-12 pt-20 sm:pt-28 lg:grid-cols-2 lg:gap-20")}>
            <div>
              <PagePill color={color}>{name}</PagePill>
              <h1 className="mt-6 max-w-xl type-hero text-balance" style={HERO_SIZE}>
                {title}
              </h1>
              {line && <p className="mt-7 max-w-md type-lead text-balance text-muted-foreground">{line}</p>}
              {note && <p className="mt-7 max-w-md type-lead text-muted-foreground">{note}</p>}
            </div>
            <form className="relative isolate grid gap-5 overflow-hidden rounded-card p-6 sm:p-10">
              <CardWash color={color} seed={6} />
              {fields.map((f, i) => (
                <Field key={f.label} id={`field-${i}`} field={f} />
              ))}
              <Button type="button" size="xl" className="mt-3 w-full">
                {submit}
              </Button>
            </form>
          </div>
        </section>
      </main>
    </>
  )
}
