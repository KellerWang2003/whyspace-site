import type { Metadata } from "next"
import { FormPage } from "@/components/form-page"

export const metadata: Metadata = { title: "Request a demo · Whyspace" }

export default function DemoPage() {
  return (
    <FormPage
      name="Request a demo"
      color="leaf"
      title="See Whyspace with your team."
      line="Tell us about your team and we’ll walk you through it."
      submit="Request a demo"
      fields={[
        { label: "Name" },
        { label: "Work email", type: "email" },
        { label: "Team size", options: ["Just me", "2 to 5", "6 to 15", "16 or more"] },
        { label: "Which AI tools does your team use?" },
      ]}
    />
  )
}
