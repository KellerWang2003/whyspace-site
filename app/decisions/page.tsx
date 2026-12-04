import { FeaturePage } from "@/components/feature-page"
import { DECISIONS, pageMeta } from "@/lib/pages"

export const metadata = pageMeta(DECISIONS)

export default function Page() {
  return <FeaturePage page={DECISIONS} />
}
