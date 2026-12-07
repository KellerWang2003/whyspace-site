import { FeaturePage } from "@/components/feature-page"
import { DESIGN_TEAMS, pageMeta } from "@/lib/pages"

export const metadata = pageMeta(DESIGN_TEAMS)

export default function Page() {
  return <FeaturePage page={DESIGN_TEAMS} />
}
