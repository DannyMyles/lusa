import type { Metadata } from "next"
import { ButtonLink } from "@/components/button"
import { CtaBand } from "@/components/cta-band"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { ServiceCard } from "@/components/service-card"
import { WhatsAppIcon } from "@/components/icons"
import { categories, photos, servicesIn, whatsappLink } from "@/content/site"

export const metadata: Metadata = {
  title: "Our Services",
  description: "Cleaning, fumigation, pest control and laundry services across Nairobi and its environs — residential and commercial.",
  alternates: { canonical: "/services/" },
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Cleaning, fumigation and laundry, organised by the job you need."
        text="Browse by category below, or go straight to a service page for full details and to request a quote."
        image={photos.fumigationTech.src}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      >
        <ButtonLink href={whatsappLink("Hello LuSa Cleaning Services, I'd like to ask about: ")} variant="light" icon={<WhatsAppIcon className="size-5" />}>Ask on WhatsApp</ButtonLink>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="container-page space-y-20">
          {categories.map((c) => (
            <div key={c.id} id={c.id} className="scroll-mt-28">
              <Reveal>
                <SectionHeading eyebrow={c.lead} title={c.title} text={c.text} />
              </Reveal>
              <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {servicesIn(c.id).map((s, i) => (
                  <Reveal as="li" key={s.slug} delay={i * 0.06}>
                    <ServiceCard service={s} />
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CtaBand title="Can't find what you need?" text="Tell us what's going on and we'll let you know how we can help." />
    </>
  )
}
