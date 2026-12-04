import type { Metadata } from "next"
import { FormPage } from "@/components/form-page"

export const metadata: Metadata = { title: "Contact · Whyspace" }

export default function ContactPage() {
  return (
    <FormPage
      title="Get in touch."
      submit="Send"
      fields={[{ label: "Name" }, { label: "Email", type: "email" }, { label: "Message", textarea: true }]}
    />
  )
}
