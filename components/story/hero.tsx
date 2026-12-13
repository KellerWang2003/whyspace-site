import { cn } from "cn"
import { LogoStrip } from "@/components/ds/logo-strip"
import { Cta } from "@/components/story/cta"
import { HOME_LANDS, HomeShot, PanelShot } from "@/components/story/app-shot"
import { Fit } from "@/components/story/fit"
import { FLOW_H, FLOW_W, FLOW_WINDOW, HeroFlow, HeroFlowSteps } from "@/components/story/hero-flow"
import { PAGE } from "@/components/story/layout"
import { NavRoom } from "@/components/story/nav"
import { HeroPainting } from "@/components/story/hero-painting"

// The app and the chats come in once the painting under them is there (Keller, Dec 9), not on bare paper first.
// The painting is a picture made after the page loads (PaintedFill), or a live drawing where that fails; it's the
// first child of the painting's box. On first load they rise a little as they fade in (Keller, Dec 10).
const AFTER_FIELD =
  "translate-y-6 opacity-0 transition-[opacity,translate] delay-500 duration-900 ease-settle motion-reduce:translate-y-0 peer-has-[>div:first-child>img]/field:translate-y-0 peer-has-[>div:first-child>img]/field:opacity-100 peer-has-[>div:first-child>svg]/field:translate-y-0 peer-has-[>div:first-child>svg]/field:opacity-100"
// The painting fades in as it arrives.
const FIELD_SHOWS =
  "opacity-0 transition-opacity duration-1000 ease-settle has-[>div:first-child>img]:opacity-100 has-[>div:first-child>svg]:opacity-100"

const HERO_SIZE = { "--text-hero": "clamp(2.75rem, 1.9rem + 2.6vw, 4.25rem)" } as React.CSSProperties

// The hero: the promise, then the flow, all on one painting that fills the hero (Keller, Dec 13: no card, the app
// straight on the landscape, the horizon low behind the app). A decision said in one AI tool lands in Whyspace (a
// project's Home, with its decisions), and another teammate's agent reads it. On a phone the same three steps
// stack, since the wide stage would be too small to read.
export function StoryHero({ still }: { still?: boolean }) {
  return (
    <section className="relative isolate overflow-hidden">
      <div data-hero className="relative isolate">
        <HeroPainting className={cn("peer/field", FIELD_SHOWS)} />
        <NavRoom />
        <div className="mx-auto max-w-5xl px-page pt-14 text-center sm:pt-20">
          {/* A step down from the system's hero size (Keller, Dec 6: a little too big), kept to this headline. */}
          <h1 className="mx-auto max-w-4xl type-hero text-balance" style={HERO_SIZE}>
            Your team&apos;s decisions, available to every agent.
          </h1>
          <p className="mx-auto mt-7 max-w-4xl type-lead text-muted-foreground">
            Whyspace turns everyday chats with AI into one source of truth for your team.
          </p>
          <Cta onPaint className="mt-10" />
        </div>
        {/* The whole width between the page's margins (Keller, Dec 13): the two chats reach out to the margins and
            the app grows with them, with room under it for the near hill to run out into the page. */}
        <div className={cn(PAGE, "mt-16 pb-48 sm:mt-20 sm:pb-60", AFTER_FIELD)}>
          <div className="relative max-md:hidden">
            {/* A soft shadow on the ground under the app, as if it stood in the field. */}
            <div aria-hidden className="absolute inset-x-1/6 top-5/6 h-1/6 rounded-full bg-paint-shadow/40 blur-2xl" />
            <Fit width={FLOW_W} height={FLOW_H}>
              <HeroFlow land={{ x: FLOW_WINDOW.left + HOME_LANDS.x, y: FLOW_WINDOW.top + HOME_LANDS.y }} still={still} onPaint>
                <HomeShot priority />
              </HeroFlow>
            </Fit>
          </div>
          <HeroFlowSteps onPaint className="md:hidden">
            <PanelShot />
          </HeroFlowSteps>
        </div>
      </div>
      <div className="py-section">
        <p className="mb-10 text-center type-body text-muted-foreground">Works with your team’s AI tools.</p>
        <LogoStrip className="mx-auto max-w-7xl" />
      </div>
    </section>
  )
}
