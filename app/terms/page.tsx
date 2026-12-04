import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = { title: "Terms · Whyspace" }

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      headings={["Using Whyspace", "Your account", "Your content", "AI features", "Payment", "Ending your account", "Changes to these terms"]}
    />
  )
}
