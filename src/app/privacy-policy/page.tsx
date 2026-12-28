import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage } from "@/components/legal-page"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How LuSa Cleaning Services handles the personal information you share with us, under the Kenya Data Protection Act, 2019.",
  alternates: { canonical: "/privacy-policy/" },
}

const Email = () => <a href={`mailto:${site.email}`}>{site.email}</a>

/** Written for the client's review: LuSa should confirm it with its own adviser before launch. */
export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="28 December 2026"
      intro={
        <p>
          LuSa Cleaning Services (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains what personal information reaches us through this website, how we use it and the rights you have under the Kenya Data Protection Act, 2019.
        </p>
      }
      sections={[
        {
          id: "who-we-are",
          title: "Who we are",
          body: (
            <>
              <p>LuSa Cleaning Services provides cleaning, fumigation, pest control and laundry services in Nairobi and its environs. For anything about your personal information, contact us:</p>
              <ul>
                <li>Email: <Email /></li>
                <li>Phone or WhatsApp: <a href={site.phone.href}>{site.phone.display}</a></li>
              </ul>
            </>
          ),
        },
        {
          id: "what-we-collect",
          title: "What we collect",
          body: (
            <>
              <p>When you use our contact form, we collect your name, phone number, email (if given), the service you're enquiring about, your location, a preferred date and any message you write, so we can prepare a quotation. The WhatsApp buttons on this site open WhatsApp with a message already written; nothing is sent until you press send there, and it then reaches us as an ordinary WhatsApp message.</p>
              <p>When you call, WhatsApp or email us directly, we receive what you choose to share, such as your name, contact details and what you need done.</p>
              <p>Like most websites, our hosting provider may record basic technical information (such as your IP address, browser type and the pages requested) to keep the site secure and working.</p>
            </>
          ),
        },
        {
          id: "how-we-use",
          title: "How we use it",
          body: (
            <ul>
              <li>to reply to your enquiry and prepare a quotation;</li>
              <li>to schedule and carry out the service you book;</li>
              <li>to keep basic records of jobs completed for our own accounts.</li>
            </ul>
          ),
        },
        {
          id: "access",
          title: "Entering your home or premises",
          body: (
            <p>
              Cleaning and pest-control work usually means our staff entering your home, office or premises. We only do this for the service you've booked, and your access arrangements (keys, gate codes, entry times) are used solely to carry out that visit.
            </p>
          ),
        },
        {
          id: "sharing",
          title: "Who we share it with",
          body: (
            <>
              <p>We do not sell your personal information or use it for advertising. We share it only when we must, for example where the law requires it.</p>
              <p>WhatsApp and email are run by other companies, who handle your messages under their own privacy policies.</p>
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies",
          body: <p>This website does not use cookies, analytics or any form of visitor tracking.</p>,
        },
        {
          id: "your-rights",
          title: "Your rights",
          body: (
            <>
              <p>Under the Data Protection Act, 2019 you have the right to:</p>
              <ul>
                <li>be told how your personal information is used;</li>
                <li>see the personal information we hold about you;</li>
                <li>ask us to correct anything that is wrong;</li>
                <li>ask us to delete information we no longer need, unless the law requires us to keep it;</li>
                <li>object to how we use your information.</li>
              </ul>
              <p>To use any of these rights, contact us at <Email />. If you are not happy with our answer, you can complain to the Office of the Data Protection Commissioner (<a href="https://www.odpc.go.ke" target="_blank" rel="noopener noreferrer">odpc.go.ke</a>).</p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to this policy",
          body: <p>We may update this policy from time to time. The date at the top shows when it last changed. See also our <Link href="/terms-of-use/">Terms of Use</Link>.</p>,
        },
      ]}
    />
  )
}
