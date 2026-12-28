import Image from "next/image"
import type { Metadata } from "next"
import { Check, Phone } from "lucide-react"
import { ButtonLink } from "@/components/button"
import { CtaBand } from "@/components/cta-band"
import { HeroSlideshow } from "@/components/hero-slideshow"
import { IconBox, whyIcon, WhatsAppIcon } from "@/components/icons"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { ServiceCard } from "@/components/service-card"
import { about, categories, getQuote, heroSlides, photos, serviceAreas, servicesIn, site, steps, whatsappLink, whyChoose } from "@/content/site"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const ticks = ["Residential & commercial cleaning", "Fumigation & pest control", "Carpet, sofa & laundry services"]

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="band-navy relative isolate flex min-h-[min(88svh,52rem)] items-center overflow-hidden pb-28 pt-32 sm:pb-32 sm:pt-36">
        <HeroSlideshow slides={heroSlides} />
        <div className="container-page">
          <div className="max-w-3xl">
            <p className="eyebrow animate-rise text-brand-soft">Nairobi &amp; its environs</p>
            <h1 className="mt-6 animate-rise text-[2.3rem] leading-[1.1] text-white [animation-delay:150ms] sm:text-5xl lg:text-[4rem]">
              Experience a cleaner, <span className="text-brand-soft">healthier and fresher</span> space.
            </h1>
            <p className="mt-7 max-w-xl animate-rise text-lg text-white/85 [animation-delay:300ms] sm:text-xl">
              Professional cleaning, fumigation, pest control and laundry services across Nairobi and its environs. We take care of your spaces so you can enjoy a cleaner, healthier environment.
            </p>
            <div className="mt-10 flex animate-rise flex-col gap-3 [animation-delay:450ms] sm:flex-row">
              <ButtonLink href={whatsappLink(getQuote.text)} variant="light" external icon={<WhatsAppIcon className="size-5" />}>{getQuote.label}</ButtonLink>
              <ButtonLink href={whatsappLink("Hello LuSa Cleaning Services, ")} variant="outline-light" arrow={false}>Chat With Us on WhatsApp</ButtonLink>
            </div>
            <ul className="mt-9 flex animate-rise flex-wrap gap-x-7 gap-y-2 text-sm text-white/80 [animation-delay:550ms]">
              {ticks.map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="size-4 text-brand-soft" aria-hidden /> {t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Trust statement strip */}
      <section className="border-b border-line bg-white py-6">
        <div className="container-page flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-semibold text-muted sm:text-base">Quotes agreed upfront. Cleaners who bring their own equipment. Pest treatments by trained technicians.</p>
          <a href={site.phone.href} className="flex shrink-0 items-center gap-2.5 text-sm font-semibold text-ink">
            <Phone className="size-4 text-brand" aria-hidden /> {site.phone.display}
          </a>
        </div>
      </section>

      {/* 3. Services overview */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="What we do" title={<>Cleaning, fumigation and <span className="text-brand">laundry</span>, all in one call</>} text="From a single room to a full office floor, pick the service you need and we'll take it from there." />
          </Reveal>
          <div className="mt-14 space-y-16">
            {categories.map((c) => (
              <div key={c.id} id={c.id} className="scroll-mt-28">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow">{c.lead}</p>
                    <h3 className="mt-2 text-2xl sm:text-3xl">{c.title}</h3>
                  </div>
                  <ButtonLink href="/services/" variant="text">View all services</ButtonLink>
                </div>
                <ul className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {servicesIn(c.id).map((s, i) => (
                    <Reveal as="li" key={s.slug} delay={i * 0.06}>
                      <ServiceCard service={s} />
                    </Reveal>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why choose LuSa */}
      <section className="border-t border-line bg-paper py-20 sm:py-24">
        <div className="container-page grid items-start gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading eyebrow="Why choose us" title={<>Reliable service, <span className="text-brand">done properly</span></>} text="We agree the job and the price upfront, bring our own equipment, and get on with it." />
            </Reveal>
            <Reveal delay={0.1} className="relative mt-10 aspect-[3/2] overflow-hidden rounded-lg">
              <Image src={photos.about1.src} alt={photos.about1.alt} fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
            </Reveal>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {whyChoose.slice(0, 4).map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 0.08} className="card p-7">
                <IconBox icon={whyIcon(i)} />
                <h3 className="mt-5 text-xl">{w.title}</h3>
                <p className="mt-2 text-muted">{w.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. How it works */}
      <section className="band-navy py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading tone="light" eyebrow="How it works" title="Four steps to a cleaner space" text="No guesswork on price and no surprises on the day." />
          </Reveal>
          <ol className="mt-14 grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.1} className="rounded-lg bg-white/[0.07] p-7">
                <span className="grid size-12 place-items-center rounded-full bg-white text-lg font-bold text-ink">{i + 1}</span>
                <h3 className="mt-6 text-xl text-white">{s.title}</h3>
                <p className="mt-3 text-white/75">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Who we are */}
      <section className="py-20 sm:py-24">
        <div className="container-page grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="relative pb-10 lg:order-2 lg:col-span-6">
            <Reveal className="relative isolate ml-auto aspect-[4/5] w-[78%] overflow-hidden rounded-lg">
              <Image src={photos.about2.src} alt={photos.about2.alt} fill sizes="(min-width: 1024px) 38vw, 78vw" className="object-cover object-top" />
            </Reveal>
            <Reveal delay={0.2} className="absolute bottom-0 left-0 isolate aspect-square w-[46%] overflow-hidden rounded-lg border-[10px] border-white shadow-lift">
              <Image src={photos.deepCleaning.src} alt={photos.deepCleaning.alt} fill sizes="(min-width: 1024px) 22vw, 46vw" className="object-cover" />
            </Reveal>
          </div>
          <div className="lg:order-1 lg:col-span-6">
            <Reveal>
              <p className="eyebrow">Who we are</p>
              <h2 className="mt-5 text-[1.9rem] sm:text-4xl lg:text-[2.6rem]">{about.title}</h2>
            </Reveal>
            <Reveal delay={0.1}>
              {about.body.map((p) => <p key={p.slice(0, 20)} className="mt-6 text-lg text-muted">{p}</p>)}
              <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
                <ButtonLink href="/about-us/" variant="text">More about us</ButtonLink>
                <ButtonLink href="/services/" variant="text">All services</ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Service areas */}
      <section className="border-t border-line bg-paper py-20 sm:py-24">
        <div className="container-page">
          <Reveal className="grid gap-10 card p-8 sm:p-12 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Service areas" title={<>Serving <span className="text-brand">Nairobi</span> and its environs</>} text="Including, but not limited to, the areas below. Not sure if we cover yours? Just ask." />
              <ul className="mt-6 flex flex-wrap gap-2">
                {serviceAreas.map((a) => (
                  <li key={a.name} className="rounded-full bg-brand-100 px-3 py-1.5 text-sm font-semibold text-brand-800">{a.name}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-stretch">
              <ButtonLink href={whatsappLink("Hello LuSa Cleaning Services, do you cover my area? I'm in: ")} icon={<WhatsAppIcon className="size-5" />}>Ask about your area</ButtonLink>
              <ButtonLink href="/contact-us/" variant="outline">Get in touch</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Call to action */}
      <CtaBand />
    </>
  )
}
