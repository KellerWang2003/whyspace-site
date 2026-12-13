# CLAUDE.md

When in doubt, ask.

@AGENTS.md

## Project

The website for Whyspace at whyspace.app. The app itself is a separate repo (whyspace-app) at app.whyspace.app; this site only explains it and links to it.

Whyspace remembers what your team decided and why, so everyone, including their AI tools, stays on the same page. It serves small product teams where everyone is a member (no leads, no roles).

## Positioning

- Every version of the page holds all three parts:
  - **Capture:** decisions are recorded as people work in their AI tools, with the why.
  - **Alignment:** everyone and every AI works from the same decisions. An AI about to go against one stops and asks.
  - **Bobbin:** it learns how you decide from the decisions you confirmed, and answers teammates, so they can ask it instead of you.
- Time zones or being away is one example, not the story.
- Say "AI tools" in copy. Pictures of AI chats lead with the person and their role, with the tool only as its small mark (Keller, Dec 6-7). The homepage hero's two chats are the exception (Keller, Dec 13): they're drawn the way Claude and ChatGPT look, with the person at the top right, and rise in once they can be seen. The help, legal and changelog pages name each tool where setup, the law or the news needs it.
- Each person's AI is their Bobbin, never their Duet (Claude has a Duet).
- Hero (the product promise, approved Dec 1): "Your team's decisions, available to every agent." with "Whyspace turns everyday chats with AI into one source of truth for your team." Keep the pair as it is.

## Copy

- Short, plain and in full sentences. Concise never means cryptic: no noun-phrase fragments or shorthand.
- Decisions, never "calls". A thread is a part of a project, never a chat. Tasks, never knots. Everyone is a member.
- No subtitles that restate a title, no helper text, no descriptions the layout can show instead. Let the layout do the talking.
- Sentence case everywhere.

## Stack

Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript, Tailwind CSS 4 and shadcn/ui on Base UI (style `base-vega`, Lucide icons). `cn` comes from the `cn` package. Ask before adding a dependency or substituting anything.

- `app/`: pages. `app/page.tsx` is the landing page, `app/download/page.tsx` the download page.
- `components/ui/`: shadcn components from the Base UI registry. Use one before making a new one. Links styled as buttons use `<Button nativeButton={false} render={<a href=… />}>` (Base UI's `render`, not Radix's `asChild`).
- `components/brand/`: the logo, the painted w (`WhyspaceLockup`, `WhyspaceIcon`), with `logo-art.ts` and the paint pictures copied from the app's `src/renderer/src/components/brand/`. Change the artwork there first, then copy it here. At 32 px and under the icon draws as the flat trace (`flat`). `app/icon.svg` is the app's `src/renderer/public/favicon.svg`, and `app/favicon.ico`, `app/icon1.png` and `app/apple-icon.png` are the app's `favicon.ico`, `icon-192.png` and `apple-touch-icon.png`.
- `components/site-header.tsx`: the nav, and `APP_URL`.
- `components/site-footer.tsx`: the footer on every page, linking the help, support, privacy and terms pages. A page that ends on `ClosingStory` draws it inside the closing's painting, and the layout's plain one steps aside there.
- `components/doc-page.tsx`: the layout for long reading text (`DocPage`, `DocTable`). Pages inside it are plain markup, and it gives headings, paragraphs and lists their type roles.
- `lib/facts.ts`: facts only Keller can give (who runs Whyspace, the contact email, how soon an account is deleted, the minimum age, the governing law). A missing one shows as a marked blank through `components/fact.tsx`. Never guess one.
- `lib/connector.ts`: the connector's address, the links that add it to Claude, Grok Build and VS Code in one step, and the standing line, kept the same as the app's.

## Design

The same look as the app: a paper page, Fraunces titles (as drawn, Keller, Dec 9), Instrument Sans text, grays, round corners, no shadows (except the app and chats on the homepage hero's painting, `shadow-on-paint`, with a hairline of light along the app's top edge only), Lucide icons at 1.5px. Forest only on primary actions; rose only on deleting. The newest design is the high-fidelity prototype in `../whyspace-wireframe` (live at wireframe.whyspace.app); its landing screens are the starting point when the page gets designed.

- `app/globals.css` is the theme: colors, fonts, type roles (`type-hero`, `type-display`, `type-title`, `type-prose`, `type-body`) and radii. Its values are copied from the app's `src/renderer/src/styles/globals.css`, so change them there first and keep the names the same.
- Theme values only: colors, fonts, type sizes, radii and spacing come from the theme's classes (`bg-paper`, `text-muted-foreground`, `type-display`, `rounded-lg`, `p-4`). Never a raw hex, font size or radius (1px hairlines and 2px focus rings are the exceptions). A value the design needs that isn't there yet becomes a new variable in `globals.css`. The logo's artwork keeps its own colors.
- Fonts are self-hosted in `app/fonts` and loaded with `next/font/local` in `app/layout.tsx`.
- Not now: dark mode.

## Site structure

- The homepage tells a story (`components/story/`, Keller, Dec 6): the promise over the app on a painting that fills the whole hero (Keller, Dec 13: `components/story/hero-painting.tsx` and `vista.ts`, horizon low behind the app, a moving balloon and windmill, a paper veil behind the app, a near hill that runs out into the page, and a nav that's see-through at the top of the page; the painting is baked into a picture per screen width in `public/paintings` so it shows at once, made by `scripts/bake-hero.mjs` from the dev-only `/bake` page: bake again after changing it). The app there is the Mac app, title bar and three lights included, on a project's Home with Latest updates open, and the decision lands at the top of its list (Keller, Dec 13), decisions said in AI tools gathering into Whyspace as you scroll, Bobbin answering while you're away, your projects at a glance, then the close: a painting the whole width that runs down under the footer (Keller, Dec 13: `components/story/closing-pond.tsx` and `closing-painting.ts`, the page’s paper hanging over its sky as a bank of cloud high above the title, rolling hills in evening light, a road from a house down over each hill onto a dock in the middle of a pond, a paper boat, and the footer standing on the pond's pale water). The first picture on the homepage and on each page is a real screenshot of the app with a generic team (`public/app-shots/`); the rest are drawn from the site's own parts, with real photos for people and never initials (`components/story/drawn.tsx`, Keller, Dec 10).
- Every other page is built from the page kit (`components/story/page-kit.tsx`: PageHero, Ground, Cards, PaintedCards, Words, Questions, ClosingStory) or `DocPage` for long reading. Facts only Keller can give stay in `lib/facts.ts`; the changelog lists only what really shipped, by Pacific date.
- Pricing (`lib/plans.ts`, Keller, Dec 7): Free ($0, 300 AI credits a month for the workspace), Pro ($25 a member, 600 credits each, clash detection, Slack) and Teams ($35 a member, 1,000 credits each, single sign-on, priority support, pay by invoice). Paying yearly takes 20% off. Bobbin is on every plan. The comparison opens inside the cards.
- A download page for the desktop app (Keller, Dec 6, like Notion's): only a big title and one big button, centered (Keller, Dec 7: no pill, no subhead), with the download for the visitor's computer (`lib/downloads.ts` reads macOS or Windows from the browser, `?os=windows` shows the other, and a quiet line under the button holds the other computer, which switches it, and Open in your browser for the web app), a picture of the overlay over an AI chat under them, and three cards on what only the desktop app does (`components/download/`). macOS downloads `Whyspace.dmg` from the newest GitHub Release on this repo (whyspace-app builds it, signed and notarized, and the app's updates read the same releases, so each one carries the DMG, the zip and `latest-mac.yml`). Windows says "Coming soon" until its installer is published: then its link goes in `lib/downloads.ts`. The pictures use a generic team, never our own projects or people. No Linux version (Keller, Dec 6).
- Nav: a full-width bar over the page (Keller, Dec 7); its menus open over the page and never push it down. Sign in (Open Whyspace once signed in) and Download on the right, Sign in in paper while the bar is see-through over the hero's sky. Once you've scrolled past the hero (`data-hero`, or the first screen on a page without one) it slides away while you scroll down and comes back when you scroll up (Keller, Dec 13); it stays while a menu is open and while it has focus.
- Privacy (`/privacy`), terms (`/terms`), support (`/support`) and connecting AI tools (`/help/connect`): AI tool directories ask for all four before they list the connector, and link to them, so their addresses stay put. The connect guide stays live at its address but out of the nav and footer (Keller, Dec 10), and there's no brand, status, contact or subprocessors page (removed Dec 10). The privacy policy's "What AI tools receive" names every field the connector sends back (whyspace-app: `connector/src/server.ts` and the database's `*_for_tools` functions), because ChatGPT's review turns away a connector that returns personal data the policy doesn't name: change the two together. The help page's menu paths match the app's Connect dialog (`lib/tools.ts`, `PROVIDERS`).
- Feature pages (Bobbin, projects, decisions, AI tools) and team pages (`/for/...`) since Keller asked (Dec 6).

## Deploys

Vercel project `whyspace-site`, Git-connected: every push to `main` deploys whyspace.app, and www.whyspace.app redirects to it. app.whyspace.app belongs to the whyspace-app project. The whyspace.app DNS zone lives on Vercel; never touch the records for mail.whyspace.app (Resend, which sends the app's email) or the Resend records on whyspace.app itself (the root MX, `send`, `rsend` and `resend._domainkey`), which receive support@whyspace.app into a Resend inbox.

## Rules

- Build only what the task asks for, and show a mockup before building anything visual that wasn't asked for.
- Before you say it's done, `npm run lint` and `npm run build` pass. (`tsc` alone fails on `LayoutProps`, which the build generates.)
- Don't touch `.env*` files. Push or merge only when asked.
