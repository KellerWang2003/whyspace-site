import { FeaturePage } from "@/components/feature-page"
import { PRODUCT_TEAMS, pageMeta } from "@/lib/pages"

export const metadata = pageMeta(PRODUCT_TEAMS)

export default function Page() {
  return <FeaturePage page={PRODUCT_TEAMS} />
}
