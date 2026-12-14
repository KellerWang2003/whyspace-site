// Bakes the site's below-the-fold paintings, icons, and grain tile into public/paintings/ so browsers never run
// multi-second SVG filters on the main thread. Run with `npm run dev` on port 3000 and Playwright on NODE_PATH:
//   NODE_PATH=../whyspace-app/node_modules node scripts/bake-paintings.mjs
import { createRequire } from "node:module"
import sharp from "sharp"

const { chromium } = createRequire(import.meta.url)("playwright")

const SITE = process.env.SITE ?? "http://localhost:3000"
const HIDE =
  "nextjs-portal{display:none!important} html,body{background:transparent!important} body *{visibility:hidden!important} svg#bake, svg#bake *{visibility:visible!important}"

const ICONS = ["clash", "docs", "versions", "chat", "who", "overlay", "lock", "credits", "mail", "repo"]

const browser = await chromium.launch()

async function measureClosing(w) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } })
  await page.goto(`${SITE}/`, { waitUntil: "networkidle", timeout: 120000 })
  await page.evaluate(() => document.fonts.ready)
  const dims = await page.evaluate(() => {
    const box = document.querySelector("[data-closing]")
    const foot = box?.querySelector("footer")
    if (!box || !foot) return null
    return { w: Math.round(box.clientWidth), h: Math.round(box.clientHeight), at: Math.round(foot.offsetTop) }
  })
  await page.close()
  return dims
}

async function shot(url, w, h, k, waitMs = 1200) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: k })
  await page.goto(url, { waitUntil: "load", timeout: 120000 })
  await page.addStyleTag({ content: HIDE })
  await page.waitForSelector("#bake")
  await page.waitForTimeout(waitMs)
  const png = await page.locator("#bake").screenshot({ omitBackground: true, timeout: 120000 })
  await page.close()
  return png
}

// 1. Measure and bake ClosingPond across responsive breakpoints (matching CLOSING_BAKES in closing-pond.tsx).
const CLOSING_WIDTHS = [
  [390, 2],
  [900, 1.5],
  [1280, 1.5],
  [1440, 1.5],
  [1920, 1.5],
  [2560, 1.5],
]
const measured = []
for (const [w, k] of CLOSING_WIDTHS) {
  const m = await measureClosing(w)
  measured.push({ ...m, k })
  console.log(`measured closing@${w}: h=${m.h} at=${m.at}`)
  const png = await shot(`${SITE}/bake?kind=closing&w=${w}&h=${m.h}&at=${m.at}`, w, m.h, k, 1500)
  await sharp(png).webp({ quality: 84, alphaQuality: 80, effort: 6 }).toFile(`public/paintings/closing-${w}.webp`)
  console.log(`closing-${w}.webp`)
}
console.log("CLOSING_BAKES:", JSON.stringify(measured))

// 2. Bake NightScene lake paintings (desktop wide + phone narrow).
const LAKES = [
  ["lake-day", 1360, 660, 1.5],
  ["lake-night", 1360, 660, 1.5],
  ["lake-day-phone", 390, 660, 2],
  ["lake-night-phone", 390, 660, 2],
]
for (const [name, w, h, k] of LAKES) {
  const kind = name.startsWith("lake-night") ? "lake-night" : "lake-day"
  const png = await shot(`${SITE}/bake?kind=${kind}&w=${w}&h=${h}`, w, h, k, 1200)
  await sharp(png).webp({ quality: 84, effort: 6 }).toFile(`public/paintings/${name}.webp`)
  console.log(`${name}.webp`)
}

// 3. Bake /download DesktopScene valley (880x620, seed=6).
{
  const png = await shot(`${SITE}/bake?kind=valley&w=880&h=620&seed=6`, 880, 620, 2, 1200)
  await sharp(png).webp({ quality: 84, effort: 6 }).toFile("public/paintings/download-valley.webp")
  console.log("download-valley.webp")
}

// 4. Bake all 10 PaintedIcons at 2x (400x280 transparent WebPs).
for (const art of ICONS) {
  const png = await shot(`${SITE}/bake?kind=icon&art=${art}&w=200&h=140`, 200, 140, 2, 400)
  await sharp(png).webp({ quality: 88, alphaQuality: 90, effort: 6 }).toFile(`public/paintings/icon-${art}.webp`)
  console.log(`icon-${art}.webp`)
}

// 5. Re-bake grain.webp at 256x256 (matching bg-size-[256px]) to cut 94 KB down to ~20 KB.
{
  const alpha = await sharp(await shot(`${SITE}/bake?w=256&h=256&tile`, 256, 256, 1, 500)).extractChannel(3).toBuffer()
  await sharp({ create: { width: 256, height: 256, channels: 3, background: { r: 77, g: 77, b: 64 } } })
    .joinChannel(alpha)
    .webp({ quality: 85, alphaQuality: 60, effort: 6 })
    .toFile("public/paintings/grain.webp")
  console.log("grain.webp")
}

await browser.close()
