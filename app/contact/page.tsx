import type { Metadata } from "next"
import { Email } from "@/components/fact"
import { FormPage } from "@/components/form-page"

export const metadata: Metadata = { title: "Contact · Whyspace" }

export default function ContactPage() {
  return (
    <FormPage
      name="Contact"
      color="sky"
      title="Get in touch."
      note={
        <>
          Or write to <Email />.
        </>
      }
      submit="Send"
      fields={[{ label: "Name" }, { label: "Email", type: "email" }, { label: "Message", textarea: true }]}
    />
  )
}
