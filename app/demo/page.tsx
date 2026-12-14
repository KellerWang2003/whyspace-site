import type { Metadata } from "next"
import { FormPage } from "@/components/form-page"
import { requestDemo } from "./actions"

export const metadata: Metadata = { title: "Request a demo · Whyspace" }

export default function DemoPage() {
  return (
    <FormPage
      name="Request a demo"
      color="leaf"
      title="See Whyspace with your team."
      line="Tell us about your team and we’ll walk you through it."
      submit="Request a demo"
      action={requestDemo}
      sent={
        <>
          <p className="type-title">Thanks, we got it.</p>
          <p className="type-body text-muted-foreground">We’ll write to you soon to find a time.</p>
        </>
      }
      fields={[
        { label: "Name", name: "name", required: true },
        { label: "Work email", name: "email", type: "email", required: true },
        { label: "Team size", name: "size", options: ["Just me", "2 to 5", "6 to 15", "16 or more"] },
        { label: "Which AI tools does your team use?", name: "tools" },
      ]}
    />
  )
}
