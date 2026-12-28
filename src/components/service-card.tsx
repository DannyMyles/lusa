import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { IconBox, serviceIcon } from "./icons"
import { photos, type Service } from "@/content/site"

/** A photo-led service card: used on the homepage and the services index. Links to the service's
 * own page, where "Request This Service" opens WhatsApp with the service already named. */
export function ServiceCard({ service }: { service: Service }) {
  const photo = photos[service.photo]
  return (
    <Link href={`/services/${service.slug}/`} className="group flex h-full flex-col overflow-hidden card transition-shadow duration-300 hover:shadow-lift">
      <div className="relative isolate aspect-[4/3] overflow-hidden">
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/70 via-night/5 to-transparent" />
        <IconBox icon={serviceIcon(service.icon)} solid className="absolute bottom-4 left-4" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="flex items-center justify-between gap-4 text-xl">
          {service.title}
          <ArrowRight className="size-5 shrink-0 text-brand transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
        </h3>
        <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">{service.short}</p>
        <p className="mt-3 text-muted">{service.summary}</p>
      </div>
    </Link>
  )
}
