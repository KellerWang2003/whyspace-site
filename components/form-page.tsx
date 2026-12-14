import { cn } from "cn"
import { CardWash, Wash, type WashColor } from "@/components/brand/paint"
import { FormSend, type FormField, type SendState } from "@/components/form-send"
import { PAGE } from "@/components/story/layout"
import { NavRoom, StoryNav } from "@/components/story/nav"
import { HERO_SIZE, PagePill } from "@/components/story/page-kit"

export type { FormField }

/** A form page in the pages' look: the page's name, title and line on the left, the form on the page's color on the
    right. `action` sends it (a server action), and `sent` takes the form's place once it has. */
export function FormPage({
  name,
  color = "leaf",
  title,
  line,
  note,
  fields,
  submit,
  action,
  sent,
}: {
  name: string
  color?: WashColor
  title: string
  line?: string
  /** A second, quieter line under the first, like another way to reach us. */
  note?: React.ReactNode
  fields: FormField[]
  submit: string
  action: (state: SendState, data: FormData) => Promise<SendState>
  sent: React.ReactNode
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
            <div className="relative isolate overflow-hidden rounded-card p-6 sm:p-10">
              <CardWash color={color} seed={6} />
              <FormSend fields={fields} submit={submit} action={action} sent={sent} />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
