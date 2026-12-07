// Thread pictures for the site, painted with the app's illustration kit (components/brand/paint.tsx).
// The thread language (Keller, Dec 6): one thread, always the same green (THREAD), thin like a cord, never
// a rainbow of ribbons. Color lives in what the thread carries: painted cards pegged on it (● decided,
// ○ open), a spool it comes off, a bow it ties. The same thread as the app's sign-in art (the line of
// cards, the badge's lanyard). Generic: no faces, names or pets.
import { cn } from "cn"
import { Bow, Card, Ribbon, Scene, Spool, type P } from "@/components/brand/paint"
import { CARD, INK, THREAD, type CardColor } from "@/components/brand/ink"

/** The thread's weight in a picture's own units: a cord, not a band. */
const CORD = 6

type Hung = { x: number; color: CardColor; mark?: "decided" | "open" | "picture"; tilt: number }

// A thread hung between two points, sagging `sag` in the middle.
const sagAt = (x: number, x0: number, x1: number, y0: number, y1: number, sag: number) => {
  const u = (x - x0) / (x1 - x0)
  return y0 + (y1 - y0) * u + sag * 4 * u * (1 - u)
}
const slopeAt = (x: number, x0: number, x1: number, y0: number, y1: number, sag: number) =>
  (Math.atan((sagAt(x + 1, x0, x1, y0, y1, sag) - sagAt(x - 1, x0, x1, y0, y1, sag)) / 2) * 180) / Math.PI

function Line({
  x0,
  x1,
  y0,
  y1,
  sag,
  cards,
  s = 1.4,
  draw,
  delay = 0,
}: {
  x0: number
  x1: number
  y0: number
  y1: number
  sag: number
  cards: Hung[]
  s?: number
  draw?: boolean
  delay?: number
}) {
  const xs = Array.from({ length: 13 }, (_, i) => x0 + ((x1 - x0) * i) / 12)
  return (
    <>
      <Ribbon
        pts={xs.map((x) => [x, sagAt(x, x0, x1, y0, y1, sag)] as P)}
        color={THREAD}
        w={CORD}
        start="none"
        end="none"
        draw={draw}
        delay={delay}
        opaque
      />
      {cards.map((c) => (
        <Card
          key={c.x}
          x={c.x}
          y={sagAt(c.x, x0, x1, y0, y1, sag) - 2}
          fill={CARD[c.color]}
          mark={c.mark}
          tilt={slopeAt(c.x, x0, x1, y0, y1, sag) + c.tilt}
          s={s}
          ink={INK.forest}
          wood={INK.wood}
        />
      ))}
    </>
  )
}

/** A line of decisions across a section: the thread with cards pegged on it, more on the left than the
    right. Behind a hero picture, the middle stays clear. */
export function ThreadLine({ draw, clearMiddle, className }: { draw?: boolean; clearMiddle?: boolean; className?: string }) {
  const cards: Hung[] = clearMiddle
    ? [
        { x: 70, color: "paper", tilt: -3 },
        { x: 170, color: "sky", mark: "picture", tilt: 2 },
        { x: 1270, color: "apricot", tilt: -2 },
        { x: 1370, color: "rose", mark: "open", tilt: 4 },
      ]
    : [
        { x: 150, color: "paper", tilt: -3 },
        { x: 330, color: "sky", mark: "picture", tilt: 2 },
        { x: 520, color: "apricot", tilt: -2 },
        { x: 720, color: "rose", mark: "open", tilt: 4 },
        { x: 920, color: "leaf", tilt: -1 },
        { x: 1130, color: "peach", tilt: 3 },
      ]
  return (
    <Scene viewBox="0 0 1440 220" className={cn("pointer-events-none", className)}>
      <Line x0={-20} x1={1460} y0={30} y1={44} sag={60} cards={cards} s={clearMiddle ? 1.4 : 1.8} draw={draw} />
    </Scene>
  )
}

/** The thread running across and tying one loop on the way: between sections, or under a title. */
export function ThreadLoop({ draw, className }: { draw?: boolean; className?: string }) {
  return (
    <Scene viewBox="0 0 1200 200" className={cn("pointer-events-none", className)}>
      <Ribbon
        pts={[[-40, 150], [240, 128], [470, 150], [610, 92], [600, 36], [540, 46], [530, 104], [640, 150], [880, 126], [1240, 140]]}
        color={THREAD}
        w={CORD}
        start="none"
        end="none"
        draw={draw}
        opaque
      />
    </Scene>
  )
}

/** The thread coming off a spool, with one decision pegged on it. For a small tile. */
export function ThreadSpool({ className }: { className?: string }) {
  const pts: P[] = [[62, 92], [96, 78], [140, 92], [184, 104], [224, 92], [270, 74]]
  return (
    <Scene viewBox="0 0 260 180" className={cn("pointer-events-none", className)}>
      <Ribbon pts={pts} color={THREAD} w={CORD * 0.7} start="none" end="none" opaque />
      <Spool x={42} y={96} s={1.5} color={THREAD} wood={INK.wood} />
      <Card x={168} y={99} fill={CARD.apricot} tilt={8} s={1.15} ink={INK.forest} wood={INK.wood} />
    </Scene>
  )
}

/** One thread from a question to its answer: an open card on one side, the same card decided on the other.
    Behind a pair of chat bubbles. */
export function ThreadCarry({ draw, className }: { draw?: boolean; className?: string }) {
  return (
    <Scene viewBox="0 0 600 260" className={cn("pointer-events-none", className)}>
      <Line x0={-20} x1={620} y0={40} y1={70} sag={70} s={1.15} draw={draw} cards={[
        { x: 70, color: "paper", mark: "open", tilt: -2 },
        { x: 530, color: "leaf", mark: "decided", tilt: 3 },
      ]} />
    </Scene>
  )
}

/** The thread from both edges, tied in a bow in the middle: settled. For a closing band. */
export function ThreadBow({ draw, className }: { draw?: boolean; className?: string }) {
  return (
    <Scene viewBox="0 0 600 200" className={cn("pointer-events-none", className)}>
      <Ribbon pts={[[-30, 120], [90, 150], [200, 128], [292, 104]]} color={THREAD} w={CORD} start="none" end="none" draw={draw} opaque />
      <Ribbon pts={[[630, 70], [520, 50], [400, 78], [308, 104]]} color={THREAD} w={CORD} start="none" end="none" draw={draw} delay={0.15} opaque />
      <Bow x={300} y={104} color={THREAD} s={1.7} />
    </Scene>
  )
}
