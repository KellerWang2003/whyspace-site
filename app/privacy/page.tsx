import type { Metadata } from "next"
import Link from "next/link"
import { DocPage, DocTable } from "@/components/doc-page"
import { Email, Fact } from "@/components/fact"

export const metadata: Metadata = { title: "Privacy policy · Whyspace" }

// What Whyspace collects, where it goes and what AI tools receive. "What AI tools receive" must
// name every field the connector sends back (whyspace-app: connector/src/server.ts and the
// database's *_for_tools functions): ChatGPT's review turns away a connector whose answers hold
// personal data this page doesn't name. Change both together.
export default function PrivacyPage() {
  return (
    <DocPage name="Privacy" title="Privacy policy" updated>
      <p>
        Whyspace keeps what your team decided and why. This policy explains what we collect to do that, how we
        use it, who else handles it, and the choices you have. <Fact name="entity" /> runs Whyspace, and
        &ldquo;we&rdquo; in this policy means <Fact name="entity" />.
      </p>
      <p>
        It covers the Whyspace app on the web and on your computer, this website, and the connector that AI
        tools use at mcp.whyspace.app.
      </p>

      <h2>What we collect</h2>
      <h3>Your account</h3>
      <p>
        Your name, email address and password. Our sign-in provider stores the password as a secure hash, so
        nobody can read it. You can also add a job title, a profile photo and a look for your Bobbin.
      </p>
      <h3>Your team&rsquo;s work</h3>
      <p>
        The workspaces, projects, threads, decisions, tasks, docs, links, files and chat messages that you and
        your teammates add, and the earlier versions of decisions and docs, each with who changed it and when.
      </p>
      <h3>Your settings and what you&rsquo;ve seen</h3>
      <p>
        Your settings, such as how your Bobbin replies and which emails you get. We also note what you&rsquo;ve
        read or seen, such as chats you&rsquo;ve opened and when you last visited a project, so Whyspace can show
        you what&rsquo;s new.
      </p>
      <h3>AI tools you connect</h3>
      <p>
        Which tool you allowed, when, and the address it signed in from, so Settings can show each connection.
        We save what the tool logs or saves for you: decisions, open questions, docs and links, tasks and their
        comments, and the projects and threads it starts, with the short quote, chat title and note it sends. We
        never receive the rest of your chat with the tool.
      </p>
      <h3>GitHub, if you connect it</h3>
      <p>
        Your GitHub user name and ID. For public repos linked to a project, we keep their pull requests and
        branches: titles, numbers, links, states, times and the GitHub user names of the people who made them.
        We don&rsquo;t store code, and we don&rsquo;t keep your GitHub sign-in.
      </p>
      <h3>Granola, if you connect it</h3>
      <p>
        Your Granola sign-in, which we keep so your Bobbin can read your meetings for you. From the day you
        connect, it reads the summary and your own notes of each new meeting once, and we keep only which
        meetings it read and the decisions it found, waiting for you to log or dismiss them. We never keep the
        meeting&rsquo;s words, and we never write to Granola. Disconnecting deletes the sign-in.
      </p>
      <h3>Technical data</h3>
      <p>
        Our hosting providers keep standard request logs, such as IP addresses, browser type and times, for a
        short time. This website and the web app count page visits with Vercel Web Analytics, which uses no
        cookies and never receives an ID from a page&rsquo;s address.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To run Whyspace: show your team its work, keep every version, send the emails you&rsquo;ve asked for, and keep it secure.</li>
        <li>
          To power Whyspace&rsquo;s AI: your Bobbin&rsquo;s answers, context docs, project updates, logging decisions
          from chats and checking new decisions for clashes. For each of these, we send the decisions, docs and
          messages it needs, only from what the people involved can see, to Anthropic&rsquo;s Claude. When your
          Bobbin logs decisions from what you write, TypeSafe&rsquo;s Jev takes a quick first read of it. A
          workspace&rsquo;s owner can turn AI off for everyone in it.
        </li>
        <li>To fix problems and improve Whyspace. For AI, we record how many requests were made and what they cost, never what they said.</li>
      </ul>
      <p>We don&rsquo;t sell your data, we don&rsquo;t show ads, and we don&rsquo;t use your data to train AI models.</p>

      <h2 id="what-ai-tools-receive" className="scroll-mt-24">
        What AI tools receive
      </h2>
      <p>
        When you connect an AI tool such as Claude, ChatGPT, Gemini, Grok Build or VS Code, it signs in as you and
        reaches only what you can see in Whyspace. Depending on what it asks, its answers from Whyspace can
        include:
      </p>
      <ul>
        <li>Your name, and the workspaces you&rsquo;re in with your access in each: owner, member or limited.</li>
        <li>
          Projects: names, briefs, threads and what each thread is for. For an archived project, when it was
          archived, who archived it and with which AI tool, and for an archived thread, when it was archived.
        </li>
        <li>
          Decisions: the title, the why, whether it&rsquo;s decided or open, who decided it, when, and which AI tool
          logged it; its project and thread; what it replaced or builds on, the options weighed, and the sources
          and short quotes saved with it.
        </li>
        <li>
          Clashes: when a new decision goes against one your team made, that decision, who decided it, when, and
          one sentence on how the two clash.
        </li>
        <li>
          Docs and other artifacts: the name, summary, link, text and version, when it last changed, and for the
          latest five versions who saved each, with which AI tool, their note and when. For an archived one,
          when it was archived and who archived it.
        </li>
        <li>
          Tasks: the title, description and status, its project and thread, who it&rsquo;s on, its due date and
          the day it was done, who added it and when, and the decisions and docs it came from. For one task in
          full, also its comments with who wrote each and when, and its ready prompt and the AI tool it&rsquo;s for.
        </li>
        <li>A link back to each of these in Whyspace.</li>
      </ul>
      <p>
        The names in these answers are the names people chose for their Whyspace profile. AI tools never receive
        email addresses, passwords, profile photos, other people&rsquo;s settings, or anything from a project
        you&rsquo;re not in. What a tool does with its answers is covered by its maker&rsquo;s privacy policy. You can
        disconnect a tool at any time in Settings › Connectors, and it&rsquo;s turned away at its next request.
      </p>

      <h2>Who we share it with</h2>
      <p>
        <strong>Your team.</strong> People in a project see its work. Someone with limited access sees only the
        projects they&rsquo;re invited to. People you share a project with see your name, title and photo.
      </p>
      <p>
        <strong>Companies that run Whyspace for us.</strong> Each handles your data only to provide its service to
        us.
      </p>
      <DocTable
        head={["Company", "What it does for Whyspace"]}
        rows={[
          ["Supabase", "Database, sign-in, file storage and server functions, in the United States"],
          ["Vercel", "Hosting for this website, the web app and the AI tool connector, and web analytics"],
          ["Anthropic", "Claude, which powers your Bobbin and Whyspace's other AI features. Its terms don't let it train models on what we send"],
          ["TypeSafe", "Jev, which takes a quick first read when your Bobbin logs decisions"],
          ["Resend", "Sends Whyspace's emails, such as invites"],
          ["GitHub", "Only if you connect it: signs you in to GitHub and sends activity from the public repos you link"],
          ["Granola", "Only if you connect it: signs you in to Granola and sends the meetings your Bobbin reads"],
        ]}
      />
      <p>
        <strong>AI tools you connect,</strong> as described above.
      </p>
      <p>
        <strong>When the law requires it,</strong> or to protect someone&rsquo;s safety or Whyspace&rsquo;s security.
      </p>

      <h2>How long we keep it</h2>
      <ul>
        <li>We keep your team&rsquo;s work while its workspace exists, with its earlier versions, so anything can be brought back.</li>
        <li>
          When a workspace&rsquo;s owner deletes it, its projects, decisions and files are deleted right away, and
          everyone in it gets an email.
        </li>
        <li>When you leave a workspace, your name stays on what you decided and wrote there, so your team&rsquo;s record stays whole.</li>
        <li>
          To delete your account, email <Email subject="Delete my account" /> from the address you sign in with.
          We delete it within <Fact name="deleteWithin" />.
        </li>
        <li>Counts and costs of AI requests, which never hold content, are kept without anything that identifies you.</li>
        <li>Request logs are kept by our hosting providers for a short time, usually days.</li>
      </ul>

      <h2>Your choices</h2>
      <ul>
        <li>See and change your profile and your work in Whyspace at any time.</li>
        <li>Choose which emails you get in Settings › Notifications.</li>
        <li>Choose how your Bobbin replies, or turn it off, in Settings › Bobbin.</li>
        <li>Disconnect AI tools, GitHub and Granola in Settings › Connectors.</li>
        <li>As a workspace&rsquo;s owner, turn AI off for everyone in Settings › General, or delete the workspace.</li>
        <li>
          Email <Email subject="My data" /> for a copy of your data, to correct it, or to delete it.
        </li>
      </ul>

      <h2>Cookies</h2>
      <p>
        Whyspace uses no advertising or tracking cookies. The app keeps you signed in with storage in your browser
        or on your computer.
      </p>

      <h2>Security</h2>
      <p>
        Access rules in the database decide who sees what, on every request, for people and AI tools alike. Files
        are private and open only through short-lived links. Your data is encrypted on its way to us and where
        it&rsquo;s stored.
      </p>

      <h2>Children</h2>
      <p>
        Whyspace isn&rsquo;t meant for anyone under <Fact name="minAge" />, and we don&rsquo;t knowingly collect their
        data.
      </p>

      <h2>Changes</h2>
      <p>
        When this policy changes, we&rsquo;ll post it here and update the date at the top. For a change that
        matters, we&rsquo;ll also tell you by email before it applies.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about your data go to <Email subject="Privacy" />. You can also find help on the{" "}
        <Link href="/support">support page</Link>.
      </p>
    </DocPage>
  )
}
