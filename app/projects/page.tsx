import { FeaturePage } from "@/components/feature-page"
import { PROJECTS, pageMeta } from "@/lib/pages"

export const metadata = pageMeta(PROJECTS)

export default function Page() {
  return <FeaturePage page={PROJECTS} />
}
