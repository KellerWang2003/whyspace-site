import type { Metadata } from "next"
import Link from "next/link"
import { DocPage } from "@/components/doc-page"
import { Email, Fact } from "@/components/fact"

export const metadata: Metadata = { title: "Terms of service · Whyspace" }

export default function TermsPage() {
  return (
    <DocPage name="Terms" title="Terms of service" updated>
      <p>
        These terms are the agreement between you and <Fact name="entity" /> (&ldquo;we&rdquo;) for using Whyspace:
        the app on the web and on your computer, and the connector AI tools use at mcp.whyspace.app. By creating
        an account or using Whyspace, you agree to them. If you use Whyspace for an organization, you agree for it
        too.
      </p>

      <h2>Your account</h2>
      <ul>
        <li>You need to be at least <Fact name="minAge" /> to use Whyspace, or older if the law where you live requires it.</li>
        <li>Use your real name and an email address you control.</li>
        <li>
          Keep your password safe. You&rsquo;re responsible for what happens in your account, including what the AI
          tools you connect do there.
        </li>
        <li>
          If you think someone else got into your account, tell us at <Email subject="Security" /> right away.
        </li>
      </ul>

      <h2>Workspaces</h2>
      <ul>
        <li>
          A workspace has one owner. Its members are in every project, and someone with limited access sees only
          the projects they&rsquo;re invited to.
        </li>
        <li>
          The owner can invite and remove people, hand the workspace to another member, turn AI off, and delete the
          workspace with everything in it.
        </li>
        <li>When you leave a workspace, what you decided and wrote there stays with your team.</li>
      </ul>

      <h2>Your content</h2>
      <ul>
        <li>You and your team own what you put in Whyspace.</li>
        <li>
          You let us store, copy, show and process it only to run Whyspace for you, including through the
          companies our <Link href="/privacy">privacy policy</Link> names.
        </li>
        <li>Only add content you have the right to share with your team.</li>
      </ul>

      <h2>AI features</h2>
      <ul>
        <li>
          Your Bobbin and Whyspace&rsquo;s other AI features can be wrong. Check anything that matters before you act
          on it.
        </li>
        <li>
          An AI tool you connect works as you, with your access, and what it logs is saved in your name. You can
          disconnect it at any time in Settings › Connectors.
        </li>
        <li>Your use of an AI tool or GitHub is also covered by its maker&rsquo;s terms.</li>
      </ul>

      <h2>Using Whyspace fairly</h2>
      <p>Don&rsquo;t use Whyspace to:</p>
      <ul>
        <li>break the law or someone else&rsquo;s rights;</li>
        <li>get into accounts, workspaces or data that aren&rsquo;t yours;</li>
        <li>upload malware, or overload, probe or take apart the service;</li>
        <li>send spam, or harass or harm anyone;</li>
        <li>resell Whyspace without our written permission.</li>
      </ul>

      <h2>Paying</h2>
      <p>
        Some features may cost money. Before you pay for anything, we&rsquo;ll show you the price and how billing
        works.
      </p>

      <h2>Ending</h2>
      <ul>
        <li>
          You can stop using Whyspace at any time. A workspace&rsquo;s owner can delete it in Settings, and anyone can
          ask us to delete their account at <Email subject="Delete my account" />.
        </li>
        <li>
          We may suspend or end your access if you break these terms or to protect other people, and we&rsquo;ll tell
          you when we can.
        </li>
      </ul>

      <h2>Changes</h2>
      <p>
        Whyspace will keep changing, and features may come and go. When these terms change, we&rsquo;ll post them
        here and update the date at the top. For a change that matters, we&rsquo;ll tell you by email before it
        applies. Using Whyspace after that means you accept the new terms.
      </p>

      <h2>No guarantees</h2>
      <p>
        We work hard to keep Whyspace running and your data safe, but we provide it as it is, without warranties,
        as far as the law allows.
      </p>

      <h2>Limits on liability</h2>
      <p>
        As far as the law allows, we aren&rsquo;t liable for indirect or consequential losses, or for lost profits,
        data or business. Our total liability to you is limited to the greater of what you paid us in the 12 months
        before the claim or 100 US dollars.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of <Fact name="law" />, and any dispute goes to the courts there.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms go to <Email subject="Terms" />.
      </p>
    </DocPage>
  )
}
