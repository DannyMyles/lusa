import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the LuSa Cleaning Services website and booking a service.",
  alternates: { canonical: "/terms-of-use/" },
}

/** Written for the client's review: LuSa should confirm it with its own adviser before launch. */
export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="28 December 2026"
      intro={<p>These terms cover using this website and requesting a quotation through it. They do not replace any separate agreement we give you when you book a service.</p>}
      sections={[
        {
          id: "the-website",
          title: "This website",
          body: <p>This website describes our services and lets you request a free quotation by WhatsApp, phone, email or the contact form. Submitting an enquiry does not book a service or create a contract — we'll confirm availability, scope and price with you before any work begins.</p>,
        },
        {
          id: "quotations",
          title: "Quotations & pricing",
          body: <p>Quotations are given based on the information you provide. The final price may change if the actual job differs from what was described (for example, a larger space, a worse infestation, or heavier soiling than mentioned). We'll always confirm the price with you before starting work.</p>,
        },
        {
          id: "scheduling",
          title: "Scheduling & access",
          body: <p>Service times are agreed with you in advance. Please make sure someone is available to grant access at the agreed time, or let us know as early as possible if you need to reschedule.</p>,
        },
        {
          id: "no-invented-claims",
          title: "Accuracy of information",
          body: <p>We try to keep this website accurate and up to date, but service descriptions are general. Ask us directly if you need details specific to your situation before booking.</p>,
        },
        {
          id: "liability",
          title: "Liability",
          body: <p>Nothing in these terms limits any liability that cannot lawfully be limited under Kenyan law. Beyond that, we are not liable for indirect or consequential losses arising from use of this website.</p>,
        },
        {
          id: "governing-law",
          title: "Governing law",
          body: <p>These terms are governed by the laws of Kenya.</p>,
        },
        {
          id: "changes",
          title: "Changes to these terms",
          body: <p>We may update these terms from time to time. The date at the top shows when they last changed. See also our <Link href="/privacy-policy/">Privacy Policy</Link>.</p>,
        },
      ]}
    />
  )
}
