import { FeaturePage } from "@/components/feature-page"
import { REMOTE_TEAMS, pageMeta } from "@/lib/pages"

export const metadata = pageMeta(REMOTE_TEAMS)

export default function Page() {
  return <FeaturePage page={REMOTE_TEAMS} />
}
