import type { Metadata } from "next"
import Link from "next/link"
import type { ReactNode } from "react"
import { CopyAddress } from "@/components/copy-address"
import { DocPage, DocTable } from "@/components/doc-page"
import { Email } from "@/components/fact"
import { ToolLogo } from "@/components/tool-logo"
import { Button } from "@/components/ui/button"
import { ADD_TO_CLAUDE, ADD_TO_GROK_BUILD, ADD_TO_VS_CODE, CONNECTOR_URL, STANDING_LINE } from "@/lib/connector"

export const metadata: Metadata = { title: "Connect AI tools · Whyspace" }

// How to connect each AI tool to Whyspace. AI tool directories link here as Whyspace's docs, so it
// covers setup, plans, example prompts, limits and what to do when it doesn't work. The menu paths
// match the app's Connect dialog (whyspace-app: src/renderer/src/lib/tools.ts, PROVIDERS).
const TOOLS = [
  { id: "claude", name: "Claude", logo: "Claude" },
  { id: "chatgpt", name: "ChatGPT", logo: "ChatGPT" },
  { id: "gemini", name: "Gemini", logo: "Gemini" },
  { id: "grok-build", name: "Grok Build", logo: "Grok Build" },
  { id: "vs-code", name: "VS Code", logo: "GitHub Copilot" },
]

const ALLOW = "Sign in to Whyspace and press Allow."

function Tool({ id, children }: { id: string; children: ReactNode }) {
  const tool = TOOLS.find((t) => t.id === id)!
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="flex items-center gap-3">
        <ToolLogo tool={tool.logo} />
        {tool.name}
      </h2>
      {children}
    </section>
  )
}

function Buttons({ children }: { children: ReactNode }) {
  return <div className="mt-6 flex flex-wrap gap-2">{children}</div>
}

function Go({ href, primary, children }: { href: string; primary?: boolean; children: ReactNode }) {
  return (
    <Button variant={primary ? "default" : "outline"} nativeButton={false} render={<a href={href} />}>
      {children}
    </Button>
  )
}

export default function ConnectPage() {
  return (
    <DocPage name="Help" color="sky" title="Connect Whyspace to your AI tools">
      <CopyAddress value={CONNECTOR_URL} />
      <nav className="mt-4 flex flex-wrap gap-2">
        {TOOLS.map((t) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            className="flex items-center gap-2 rounded-lg border px-3 py-1.5 type-body transition-colors hover:bg-muted"
          >
            <ToolLogo tool={t.logo} className="size-4" />
            {t.name}
          </a>
        ))}
      </nav>
      <p>
        Add this address to your AI tool, then sign in to Whyspace and press Allow. The tool works as you, with
        your access, and reaches only the projects you&rsquo;re in.
      </p>

      <Tool id="claude">
        <ol>
          <li>Press Add to Claude, or open Customize › Connectors › Add › Add custom connector and paste the address.</li>
          <li>Press Add, then Connect.</li>
          <li>{ALLOW}</li>
          <li>In a chat, check that Whyspace is on under + › Connectors.</li>
        </ol>
        <p>
          Every Claude plan can add it, and a Free plan has room for one custom connector. On Team and Enterprise,
          an owner adds Whyspace for the organization first, and then each person connects. Once added, it works
          in Claude on the web, on your computer and on your phone.
        </p>
        <Buttons>
          <Go href={ADD_TO_CLAUDE} primary>
            Add to Claude
          </Go>
        </Buttons>
      </Tool>

      <Tool id="chatgpt">
        <ol>
          <li>On chatgpt.com, open Plugins, press Add, then Add custom MCP server.</li>
          <li>Name it Whyspace, paste the address, choose OAuth and create it.</li>
          <li>{ALLOW}</li>
        </ol>
        <p>
          Add it on the web. Business, Enterprise and Edu workspaces can use every tool, and an admin may need to
          add Whyspace first. On other plans, ChatGPT may only be able to read from Whyspace.
        </p>
        <Buttons>
          <Go href="https://chatgpt.com/plugins">Open ChatGPT</Go>
        </Buttons>
      </Tool>

      <Tool id="gemini">
        <ol>
          <li>On gemini.google.com, open Settings › Connected Apps › Add a custom app.</li>
          <li>Paste the address.</li>
          <li>{ALLOW}</li>
        </ol>
        <p>
          Gemini&rsquo;s custom apps work with personal Google accounts, for people 18 and older in the US, and are
          added on the web.
        </p>
        <Buttons>
          <Go href="https://gemini.google.com/app">Open Gemini</Go>
        </Buttons>
      </Tool>

      <Tool id="grok-build">
        <h3>Desktop app</h3>
        <ol>
          <li>Press Add to Grok Build, or open Customize › MCPs › New MCP Server and paste the address.</li>
          <li>{ALLOW}</li>
        </ol>
        <h3>Cloud agents</h3>
        <ol>
          <li>On cursor.com/agents, press + beside the prompt, then MCP Servers › Add MCP, and paste the address.</li>
          <li>{ALLOW}</li>
        </ol>
        <p>
          The desktop app and cloud agents sign in separately, so connect each one you use. Both show under Grok
          Build in Settings › Connectors.
        </p>
        <Buttons>
          <Go href={ADD_TO_GROK_BUILD} primary>
            Add to Grok Build
          </Go>
          <Go href="https://cursor.com/agents">Open cloud agents</Go>
        </Buttons>
      </Tool>

      <Tool id="vs-code">
        <ol>
          <li>
            Press Add to VS Code and confirm in VS Code. Or run MCP: Add Server from the Command Palette, choose
            HTTP and paste the address.
          </li>
          <li>When VS Code asks, sign in to Whyspace and press Allow.</li>
          <li>Ask GitHub Copilot Chat about your team&rsquo;s decisions.</li>
        </ol>
        <Buttons>
          <Go href={ADD_TO_VS_CODE} primary>
            Add to VS Code
          </Go>
        </Buttons>
      </Tool>

      <h2>Make it automatic</h2>
      <p>
        Paste this line in your tool&rsquo;s instructions, so it checks Whyspace and logs what you decide in every
        chat without being asked.
      </p>
      <CopyAddress value={STANDING_LINE} label="Copy line" wrap />
      <DocTable
        head={["Tool", "Where it goes"]}
        rows={[
          ["Claude", "Settings › Your Claude › Instructions"],
          ["ChatGPT", "Settings › Personalization › Custom instructions, and in any ChatGPT project with its own instructions"],
          ["Gemini", "Settings › Personal Intelligence › Instructions for Gemini"],
          ["Grok Build", "Customize › Rules › User Rules"],
        ]}
      />

      <h2>Try it</h2>
      <ul>
        <li>&ldquo;What has my team decided about onboarding?&rdquo;</li>
        <li>&ldquo;We&rsquo;re going with weekly releases. Log that in Whyspace.&rdquo;</li>
        <li>&ldquo;Log an open question: should the main button say Start or Get started?&rdquo;</li>
        <li>&ldquo;Save this brief to the Launch project.&rdquo;</li>
        <li>&ldquo;Check our decisions before you rewrite the pricing page.&rdquo;</li>
        <li>&ldquo;Start a project called Website refresh.&rdquo;</li>
      </ul>

      <h2>What it can do</h2>
      <ul>
        <li>Find and read the decisions and docs in projects you&rsquo;re in.</li>
        <li>Log decisions and open questions in your name. The why is only what you said, and it never makes one up.</li>
        <li>Save docs and update them, always from the newest version. Every version is kept.</li>
        <li>Start and archive projects, after checking with you. Someone with limited access can&rsquo;t.</li>
        <li>Stop and ask you when a new decision goes against one your team made.</li>
        <li>It can&rsquo;t delete anything or reach a project you&rsquo;re not in.</li>
      </ul>
      <p>
        <Link href="/privacy#what-ai-tools-receive">What AI tools receive</Link> is in our privacy policy.
      </p>

      <h2>Disconnect</h2>
      <p>
        In Whyspace, open Settings › Connectors and choose Manage beside the tool. It&rsquo;s turned away at its next
        request. You can also remove Whyspace in the tool&rsquo;s own settings.
      </p>

      <h2>If something goes wrong</h2>
      <h3>The tool can&rsquo;t connect</h3>
      <p>Check that the address is exactly {CONNECTOR_URL}, with nothing after it, and connect again from the tool.</p>
      <h3>The allow page says the request doesn&rsquo;t work anymore</h3>
      <p>A request lasts a few minutes. Start connecting again from the tool.</p>
      <h3>The tool doesn&rsquo;t use Whyspace</h3>
      <p>Check that Whyspace is turned on in the chat, and paste the line above in the tool&rsquo;s instructions.</p>
      <h3>ChatGPT can read but can&rsquo;t log</h3>
      <p>Some ChatGPT plans let custom connectors only read. Business, Enterprise and Edu workspaces can use every tool.</p>
      <h3>An earlier connection stopped working</h3>
      <p>Allowing Claude or ChatGPT again ends its earlier connection, and the new one takes over.</p>
      <p>
        Still stuck? Email <Email subject="Connecting an AI tool" />.
      </p>
    </DocPage>
  )
}
