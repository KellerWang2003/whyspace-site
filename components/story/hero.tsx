import { cn } from "cn"
import { LogoStrip } from "@/components/ds/logo-strip"
import { Cta } from "@/components/story/cta"
import { HOME_LANDS, HomeShot, PanelShot } from "@/components/story/app-shot"
import { Fit } from "@/components/story/fit"
import { FLOW_H, FLOW_W, FLOW_WINDOW, HeroFlow, HeroFlowSteps } from "@/components/story/hero-flow"
import { PAGE } from "@/components/story/layout"
import { NavRoom } from "@/components/story/nav"
import { Watercolor } from "@/components/story/watercolor"

// The app and the chats come in once the painting under them is there (Keller, Dec 9), not on bare paper first.
// The painting is a picture made after the page loads (PaintedFill), or a live drawing where that fails.
// On first load they rise a little as they fade in (Keller, Dec 10), after the painting has risen in under them.
const AFTER_FIELD =
  "translate-y-6 opacity-0 transition-[opacity,translate] delay-500 duration-900 ease-settle motion-reduce:translate-y-0 peer-has-[img]/field:translate-y-0 peer-has-[img]/field:opacity-100 peer-has-[svg]/field:translate-y-0 peer-has-[svg]/field:opacity-100"
// The painted card rises in as its painting arrives (its first child is the painting's box).
const FIELD_RISES =
  "translate-y-10 opacity-0 transition-[opacity,translate] duration-1000 ease-settle motion-reduce:translate-y-0 has-[>div:first-child>img]:translate-y-0 has-[>div:first-child>img]:opacity-100 has-[>div:first-child>svg]:translate-y-0 has-[>div:first-child>svg]:opacity-100"

const HERO_SIZE = { "--text-hero": "clamp(2.75rem, 1.9rem + 2.6vw, 4.25rem)" } as React.CSSProperties

// The hero: the promise, then the flow on a painted field. A decision said in one AI tool lands in Whyspace (a
// project's Home, with its decisions), and another teammate's agent reads it. On a phone the same three steps
// stack, since the wide stage would be too small to read.
export function StoryHero({ still }: { still?: boolean }) {
  return (
    <section className="relative isolate overflow-hidden">
      <NavRoom />
      <div className="mx-auto max-w-5xl px-page pt-14 text-center sm:pt-20">
        {/* A step down from the system's hero size (Keller, Dec 6: a little too big), kept to this headline. */}
        <h1 className="mx-auto max-w-4xl type-hero text-balance" style={HERO_SIZE}>
          Your team&apos;s decisions, available to every agent.
        </h1>
        <p className="mx-auto mt-7 max-w-4xl type-lead text-muted-foreground">
          Whyspace turns everyday chats with AI into one source of truth for your team.
        </p>
        <Cta className="mt-10" />
      </div>
      <div className={cn(PAGE, "mt-12 sm:mt-14")}>
        {/* A band of sky over the app window (Keller, Dec 7: less than 70px, more than 24px). */}
        <div className={cn("relative isolate overflow-hidden rounded-card px-3 pt-6 pb-6 sm:px-12 sm:pt-12 sm:pb-10", FIELD_RISES)}>
          {/* The painting with some of its color taken out, so the app and the chats stand out on it (Keller, Dec 7). */}
          <Watercolor className="peer/field -z-10 brightness-104 contrast-90 saturate-60" />
          <div className={cn("max-md:hidden", AFTER_FIELD)}>
            <Fit width={FLOW_W} height={FLOW_H}>
              <HeroFlow land={{ x: FLOW_WINDOW.left + HOME_LANDS.x, y: FLOW_WINDOW.top + HOME_LANDS.y }} still={still}>
                <HomeShot priority />
              </HeroFlow>
            </Fit>
          </div>
          <HeroFlowSteps className={cn("md:hidden", AFTER_FIELD)}>
            <PanelShot />
          </HeroFlowSteps>
        </div>
      </div>
      <div className="py-section">
        <p className="mb-10 text-center type-body text-muted-foreground">Works with the AI tools your team already uses.</p>
        <LogoStrip className="mx-auto max-w-7xl" />
      </div>
    </section>
  )
}
