import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = { title: "Privacy · Whyspace" }

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      headings={["What we collect", "How we use it", "AI tools and Claude", "Who we share it with", "How long we keep it", "Your choices", "Contact us"]}
    />
  )
}
