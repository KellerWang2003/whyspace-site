// One width for the whole homepage, so the nav, every picture and every grid share the same two edges.
export const PAGE = "mx-auto w-full max-w-360 px-page"

// A corner wash in the middle of the page has no window corner to tuck into, so its top fades in instead of
// starting as a straight cut where its section begins (and a bottom one fades out before the next section). A wash
// hangs 16% of its height past its corner (Wash's CORNER), so its fade ends at 80%, inside the section.
export const WASH_SOFT_TOP = "mask-t-from-40% mask-t-to-80%"
export const WASH_SOFT_BOTTOM = "mask-b-from-40% mask-b-to-80%"
