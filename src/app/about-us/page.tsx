import Image from "next/image"
import type { Metadata } from "next"
import { ButtonLink } from "@/components/button"
import { CtaBand } from "@/components/cta-band"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { WhatsAppIcon } from "@/components/icons"
import { about, photos, whatsappLink, whyChoose } from "@/content/site"

export const metadata: Metadata = {
  title: "About Us",
  description: "LuSa Cleaning Services provides cleaning, fumigation, pest control and laundry services across Nairobi and its environs.",
  alternates: { canonical: "/about-us/" },
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A cleaning and pest-control team you can rely on."
        text="Here's who we are, what we do, and how we approach every job — residential or commercial."
        image={photos.about1.src}
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-page grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">Who we are</p>
              <h2 className="mt-5 text-[1.9rem] sm:text-4xl lg:text-[2.6rem]">{about.title}</h2>
            </Reveal>
            <Reveal delay={0.1}>
              {about.body.map((p) => <p key={p.slice(0, 20)} className="mt-6 text-lg text-muted">{p}</p>)}
            </Reveal>
          </div>
          <div className="relative pb-10 lg:col-span-6">
            <Reveal className="relative isolate ml-auto aspect-[4/5] w-[78%] overflow-hidden rounded-lg">
              <Image src={photos.about2.src} alt={photos.about2.alt} fill sizes="(min-width: 1024px) 38vw, 78vw" className="object-cover" />
            </Reveal>
            <Reveal delay={0.2} className="absolute bottom-0 left-0 isolate aspect-square w-[46%] overflow-hidden rounded-lg border-[10px] border-white shadow-lift">
              <Image src={photos.officeCleaning.src} alt={photos.officeCleaning.alt} fill sizes="(min-width: 1024px) 22vw, 46vw" className="object-cover" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-20 sm:py-24">
        <div className="container-page grid gap-6 sm:grid-cols-2">
          <Reveal className="card p-8">
            <p className="eyebrow">Our mission</p>
            <p className="mt-4 text-xl text-ink">{about.mission}</p>
          </Reveal>
          <Reveal delay={0.1} className="card p-8">
            <p className="eyebrow">Our vision</p>
            <p className="mt-4 text-xl text-ink">{about.vision}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Our approach" title={<>Residential and commercial, <span className="text-brand">treated the same way</span></>} text="Whatever the space, the approach is the same: understand the job, agree it clearly, then do it properly." />
          </Reveal>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((w) => (
              <Reveal as="li" key={w.title} className="card p-7">
                <h3 className="text-xl">{w.title}</h3>
                <p className="mt-2 text-muted">{w.text}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10">
            <ButtonLink href={whatsappLink("Hello LuSa Cleaning Services, ")} icon={<WhatsAppIcon className="size-5" />}>Chat with us on WhatsApp</ButtonLink>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
