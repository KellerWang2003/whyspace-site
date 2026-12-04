import type { Metadata } from "next"
import { FormPage } from "@/components/form-page"

export const metadata: Metadata = { title: "Request an invite · Whyspace" }

export default function InvitePage() {
  return (
    <FormPage
      title="Request an invite."
      line="Whyspace is invite only for now. We'll email you when there's room for your team."
      submit="Request an invite"
      fields={[{ label: "Work email", type: "email" }, { label: "Team size", options: ["Just me", "2 to 5", "6 to 15", "16 or more"] }]}
    />
  )
}
