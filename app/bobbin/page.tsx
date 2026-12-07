import { FeaturePage } from "@/components/feature-page"
import { BOBBIN, pageMeta } from "@/lib/pages"

export const metadata = pageMeta(BOBBIN)

export default function Page() {
  return <FeaturePage page={BOBBIN} />
}
