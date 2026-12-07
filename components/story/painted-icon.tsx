"use client"
// Small watercolor pictures for the feature cards: a few simple shapes in the app's pigments, overlapping
// like wet paint, made with the app's watercolor filter and painted once (PaintedFill).
import { PaintedFill } from "@/components/brand/painted-fill"
import { paintFilterMarkup } from "@/components/brand/paint-filter"
import { PIGMENT } from "@/components/brand/hand"
import { mixHex } from "@/components/brand/paint"
import { cn } from "cn"

const tint = (pigment: string, wash: string, t = 0.55) => mixHex(pigment, wash, t)
const C = {
  leaf: tint(PIGMENT.leaf, PIGMENT.leafWash),
  apricot: tint(PIGMENT.apricot, PIGMENT.apricotWash, 0.7),
  sky: tint(PIGMENT.sky, PIGMENT.skyWash, 0.6),
  rose: tint(PIGMENT.rose, PIGMENT.roseWash, 0.5),
  lavender: tint(PIGMENT.lavender, PIGMENT.lavenderWash, 0.55),
  forest: PIGMENT.forest,
}

// Every shape multiplies over the ones under it, so overlaps go darker, as pigment does.
const shape = (el: string, fill: string, opacity = 0.85, f = "p") => el.replace("/>", ` fill="${fill}" opacity="${opacity}" filter="url(#${f})" style="mix-blend-mode:multiply"/>`)
const rr = (x: number, y: number, w: number, h: number, r: number, rot = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"${rot ? ` transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"` : ""}/>`
const circle = (cx: number, cy: number, r: number) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`
const bubble = (x: number, y: number, w: number, h: number, tail: "l" | "r") =>
  `<path d="M${x + 14} ${y}h${w - 28}a14 14 0 0 1 14 14v${h - 28}a14 14 0 0 1-14 14h${tail === "r" ? -(w - 52) : -24}${tail === "r" ? "" : ""}l${tail === "l" ? -10 : 10} 14l${tail === "l" ? -6 : -22}-14h${tail === "r" ? -6 : -(w - 68)}a14 14 0 0 1-14-14v${-(h - 28)}a14 14 0 0 1 14-14z"/>`

// Drawn in a 200 x 140 box.
const ART = {
  // Two decisions that overlap: where they meet is the clash.
  clash: () => shape(circle(78, 70, 44), C.rose) + shape(circle(124, 70, 44), C.sky),
  // Sheets of a doc, fanned.
  docs: () => shape(rr(46, 30, 70, 88, 10, -12), C.sky, 0.75) + shape(rr(66, 26, 70, 88, 10, 0), C.lavender, 0.6) + shape(rr(88, 30, 70, 88, 10, 12), C.apricot, 0.7),
  // Versions: the same shape again and again, older ones fading.
  versions: () => [0, 1, 2, 3].map((i) => shape(circle(46 + i * 36, 70, 30), C.lavender, 0.3 + i * 0.2)).join(""),
  // A chat, and the decision pulled out of it.
  chat: () => shape(bubble(30, 24, 96, 62, "l"), C.leaf) + shape(bubble(84, 52, 86, 58, "r"), C.apricot) + shape(circle(127, 80, 7), C.forest, 0.9),
  // Teammates side by side, one of them at work right now.
  who: () => shape(circle(62, 74, 34), C.apricot) + shape(circle(100, 66, 34), C.sky) + shape(circle(138, 74, 34), C.leaf) + shape(circle(100, 66, 7), C.forest, 0.9),
  // A panel floating over a window.
  overlay: () => shape(rr(26, 26, 128, 88, 12), C.sky, 0.7) + shape(rr(118, 44, 56, 78, 14), C.rose) + shape(circle(146, 62, 6), C.forest, 0.9),
  // A lock: the shackle, the body under it and the keyhole.
  lock: () =>
    shape(`<path d="M76 66V50a24 24 0 0 1 48 0v16" stroke-width="10" stroke-linecap="round"/>`, "none").replace('fill="none"', `fill="none" stroke="${C.lavender}"`) +
    shape(rr(54, 60, 92, 62, 16), C.sky, 0.8) +
    shape(circle(100, 90, 8), C.forest, 0.9),
  // A stack of credits, seen from the side.
  credits: () => [0, 1, 2].map((i) => shape(rr(52, 88 - i * 24, 96, 30, 15), C.apricot, 0.45 + i * 0.2)).join(""),
  // A letter: the envelope and its fold.
  mail: () =>
    shape(rr(40, 34, 120, 78, 14), C.sky, 0.75) +
    shape(`<path d="M46 42l54 38 54-38" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`, "none").replace('fill="none"', `fill="none" stroke="${C.lavender}"`),
  // Branches meeting.
  repo: () =>
    shape(`<path d="M62 30v80M62 74c0-22 76-10 76-34" stroke-width="9" stroke-linecap="round"/>`, "none").replace('fill="none"', `fill="none" stroke="${C.lavender}"`) +
    shape(circle(62, 30, 15), C.rose) +
    shape(circle(62, 110, 15), C.leaf) +
    shape(circle(138, 38, 15), C.apricot),
}
export type Art = keyof typeof ART

export function PaintedIcon({ art, className }: { art: Art; className?: string }) {
  return (
    <div className={cn("relative h-35 w-50", className)}>
      <PaintedFill
        color={`icon-${art}`}
        seed={art.length + 3}
        paint={(w, h) => `<defs>${paintFilterMarkup("p", "painted", art.length + 3)}</defs><g transform="scale(${w / 200} ${h / 140})">${ART[art]()}</g>`}
      />
    </div>
  )
}
