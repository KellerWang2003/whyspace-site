// Bakes the homepage hero's painting into public/paintings (see components/story/hero-painting.tsx). Run it with
// `npm run dev` going on port 3000, from a place where Playwright and its Chromium are installed (it isn't one of the
// site's packages): `node scripts/bake-hero.mjs`. Sharp comes with Next.
import { createRequire } from "node:module"
import sharp from "sharp"

// Playwright is found wherever it's installed (NODE_PATH), not from the site's packages.
const { chromium } = createRequire(import.meta.url)("playwright")

const SITE = process.env.SITE ?? "http://localhost:3000"
// Each width's hero size (matches BAKES in hero-painting.tsx), and how sharp to paint it.
const BAKES = [
  [390, 1650, 2],
  [900, 1182, 1.5],
  [1100, 1299, 1.5],
  [1280, 1403, 1.5],
  [1440, 1495, 1.5],
  [1680, 1488, 1.5],
  [1920, 1481, 1.5],
  [2560, 1481, 1.5],
]
const HIDE =
  "nextjs-portal{display:none!important} html,body{background:transparent!important} body *{visibility:hidden!important} svg#bake, svg#bake *{visibility:visible!important}"

const browser = await chromium.launch()
async function shot(w, h, k, tile) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: k })
  await page.goto(`${SITE}/bake?w=${w}&h=${h}${tile ? "&tile" : ""}`, { waitUntil: "load", timeout: 120000 })
  await page.addStyleTag({ content: HIDE })
  await page.waitForSelector("#bake")
  await page.waitForTimeout(1500)
  const png = await page.locator("#bake").screenshot({ omitBackground: true, timeout: 120000 })
  await page.close()
  return png
}
for (const [w, h, k] of BAKES) {
  await sharp(await shot(w, h, k)).webp({ quality: 85, alphaQuality: 80, effort: 6 }).toFile(`public/paintings/hero-${w}.webp`)
  console.log(`hero-${w}.webp`)
}
// The grain is one color with the noise in its alpha, so keep only the alpha and set the color plainly: it's a third
// of the size.
const alpha = await sharp(await shot(256, 256, 2, true)).extractChannel(3).toBuffer()
await sharp({ create: { width: 512, height: 512, channels: 3, background: { r: 77, g: 77, b: 64 } } })
  .joinChannel(alpha)
  .webp({ quality: 90, alphaQuality: 70, effort: 6 })
  .toFile("public/paintings/grain.webp")
console.log("grain.webp")
await browser.close()
