import Image from "next/image"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Check } from "lucide-react"
import { ButtonLink } from "@/components/button"
import { CtaBand } from "@/components/cta-band"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { ServiceCard } from "@/components/service-card"
import { WhatsAppIcon } from "@/components/icons"
import { categoryOf, photos, serviceBySlug, services, servicesIn, whatsappLink } from "@/content/site"

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const service = serviceBySlug((await params).slug)
  if (!service) return {}
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}/` },
  }
}

export default async function ServiceDetailPage({ params }: Params) {
  const service = serviceBySlug((await params).slug)
  if (!service) notFound()

  const category = categoryOf(service.category)
  const photo = photos[service.photo]
  const related = servicesIn(service.category).filter((s) => s.slug !== service.slug).slice(0, 3)
  const requestText = `Hello LuSa Cleaning Services, I'd like to request your ${service.title} service. Details: `

  return (
    <>
      <PageHero
        eyebrow={category.title}
        title={service.title}
        text={service.summary}
        image={photo.src}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: service.title }]}
      >
        <ButtonLink href={whatsappLink(requestText)} variant="light" icon={<WhatsAppIcon className="size-5" />}>Request This Service</ButtonLink>
        <ButtonLink href="/contact-us/" variant="outline-light" arrow={false}>Get a free quote</ButtonLink>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="container-page grid items-start gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading eyebrow="What's included" title="What this service covers" />
              <ul className="mt-7 space-y-4">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-lg text-slate">
                    <Check className="mt-1 size-5 shrink-0 text-brand" aria-hidden /> {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="card overflow-hidden">
              <div className="relative isolate aspect-[4/3]">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
              </div>
              <div className="p-7">
                <p className="eyebrow">Suited to</p>
                <ul className="mt-4 space-y-2.5">
                  {service.suitableFor.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-slate"><Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden /> {f}</li>
                  ))}
                </ul>
                <ButtonLink href={whatsappLink(requestText)} className="mt-7 w-full" icon={<WhatsAppIcon className="size-5" />}>Request This Service</ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line bg-paper py-20 sm:py-24">
          <div className="container-page">
            <Reveal>
              <SectionHeading eyebrow="More in this category" title={`Other ${category.title.toLowerCase()}`} />
            </Reveal>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s, i) => (
                <Reveal as="li" key={s.slug} delay={i * 0.06}>
                  <ServiceCard service={s} />
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-10">
              <ButtonLink href="/services/" variant="outline">All services</ButtonLink>
            </Reveal>
          </div>
        </section>
      )}

      <CtaBand title={`Ready to book ${service.title.toLowerCase()}?`} text="Send us the details and we'll get back to you with a clear quote." />
    </>
  )
}

export const dynamicParams = false
