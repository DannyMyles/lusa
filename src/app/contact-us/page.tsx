import type { Metadata } from "next"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { WhatsAppIcon } from "@/components/icons"
import { photos, site, whatsappLink } from "@/content/site"

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get a free quote or book a cleaning, fumigation or laundry service across Nairobi and its environs.",
  alternates: { canonical: "/contact-us/" },
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Tell us what you need, we'll take it from there."
        text="Call, WhatsApp or fill in the form below and we'll get back to you with a free quotation."
        image={photos.contact.src}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow">Get in touch</p>
              <h2 className="mt-4 text-3xl">Every way to reach us</h2>
              <ul className="mt-8 space-y-6">
                <li className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-800"><Phone className="size-5" aria-hidden /></span>
                  <div>
                    <p className="font-semibold text-ink">Call us</p>
                    <a href={site.phone.href} className="text-muted hover:text-brand-600">{site.phone.display}</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-800"><WhatsAppIcon className="size-5" /></span>
                  <div>
                    <p className="font-semibold text-ink">WhatsApp</p>
                    <a href={whatsappLink("Hello LuSa Cleaning Services, ")} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-brand-600">{site.phone.short}</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-800"><Mail className="size-5" aria-hidden /></span>
                  <div>
                    <p className="font-semibold text-ink">Email</p>
                    <a href={`mailto:${site.email}`} className="text-muted hover:text-brand-600 [overflow-wrap:anywhere]">{site.email}</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-800"><Clock className="size-5" aria-hidden /></span>
                  <div>
                    <p className="font-semibold text-ink">Operating hours</p>
                    <p className="text-muted">Mon – Sat: 7:00 AM – 7:00 PM<br />Sun: By appointment</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-800"><MapPin className="size-5" aria-hidden /></span>
                  <div>
                    <p className="font-semibold text-ink">Coverage area</p>
                    <p className="text-muted">{site.areaServed}</p>
                  </div>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="card p-7 lg:col-span-8 sm:p-10">
            <h2 className="text-2xl">How can we help?</h2>
            <p className="mt-2 text-muted">Fill this in and we'll come back to you with a free quotation.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>

        <div className="container-page mt-14">
          <Reveal className="card flex min-h-[20rem] flex-col items-center justify-center gap-3 border border-dashed border-line bg-paper p-10 text-center">
            <MapPin className="size-8 text-brand" aria-hidden />
            <p className="text-lg font-semibold text-ink">Service area map</p>
            <p className="max-w-md text-muted">We serve {site.areaServed}. A live map will go here once an office or depot address is confirmed.</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
