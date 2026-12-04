import { FeaturePage } from "@/components/feature-page"
import { AI_TOOLS, pageMeta } from "@/lib/pages"

export const metadata = pageMeta(AI_TOOLS)

export default function Page() {
  return <FeaturePage page={AI_TOOLS} />
}
