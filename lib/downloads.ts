// Where each desktop app downloads from: the newest GitHub Release on this repo, which whyspace-app's
// electron-builder makes (signed and notarized on the Mac). The app's updates read the same releases.
const LATEST = "https://github.com/KellerWang2003/whyspace-site/releases/latest/download"

export type Platform = "mac" | "windows"

export const PLATFORMS: Record<Platform, { label: string; href: string | null }> = {
  mac: { label: "macOS", href: `${LATEST}/Whyspace.dmg` },
  // No Windows build is published yet: its button says Coming soon until this has a link.
  windows: { label: "Windows", href: null },
}

/** The visitor's computer, from the browser. Anything that isn't Windows gets the Mac app. */
export function detectPlatform(): Platform {
  if (typeof navigator === "undefined") return "mac"
  const forced = new URLSearchParams(window.location.search).get("os")
  if (forced === "mac" || forced === "windows") return forced
  const hints = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData
  const platform = hints?.platform || navigator.userAgent
  return /win/i.test(platform) ? "windows" : "mac"
}
