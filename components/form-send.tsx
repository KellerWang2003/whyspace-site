"use client"

import { useActionState } from "react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export type FormField = { label: string; name: string; type?: string; textarea?: boolean; options?: string[]; required?: boolean }
export type SendState = { sent: boolean; error?: string }

// Fields a step taller than the app's, for a page with this much room.
const TALL = "h-11"
const TALL_SELECT = "data-[size=default]:h-11"

function Field({ id, field }: { id: string; field: FormField }) {
  const items = field.options?.map((o) => ({ value: o, label: o }))
  return (
    <div className="grid gap-2">
      <Label htmlFor={items ? undefined : id}>{field.label}</Label>
      {field.textarea ? (
        <Textarea id={id} name={field.name} required={field.required} className="min-h-32" />
      ) : items ? (
        <Select items={items} name={field.name}>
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
        <Input id={id} name={field.name} type={field.type ?? "text"} required={field.required} className={TALL} />
      )}
    </div>
  )
}

/** The form's fields and its button, sent with `action`; once it's sent, a thank-you takes their place. */
export function FormSend({
  fields,
  submit,
  sent,
  action,
}: {
  fields: FormField[]
  submit: string
  /** What shows in the form's place once it's sent. */
  sent: React.ReactNode
  action: (state: SendState, data: FormData) => Promise<SendState>
}) {
  const [state, send, pending] = useActionState(action, { sent: false })
  if (state.sent)
    return (
      <div role="status" className="grid min-h-80 content-center gap-3 text-center">
        {sent}
      </div>
    )
  return (
    <form action={send} className="grid gap-5">
      {fields.map((f, i) => (
        <Field key={f.name} id={`field-${i}`} field={f} />
      ))}
      {/* Nobody sees this field, so only a bot fills it in. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="sr-only" />
      <Button type="submit" size="xl" className="mt-3 w-full" disabled={pending}>
        {pending ? "Sending…" : submit}
      </Button>
      {state.error && (
        <p aria-live="polite" className="type-body">
          {state.error}
        </p>
      )}
    </form>
  )
}
