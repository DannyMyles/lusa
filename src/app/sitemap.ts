import type { MetadataRoute } from "next"
import { services, site } from "@/content/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ["/", 1],
    ["/about-us/", 0.7],
    ["/services/", 0.9],
    ["/contact-us/", 0.8],
    ["/privacy-policy/", 0.2],
    ["/terms-of-use/", 0.2],
  ]
  const servicePages: [string, number][] = services.map((s) => [`/services/${s.slug}/`, 0.8])
  return [...pages, ...servicePages].map(([path, priority]) => ({ url: `${site.url}${path}`, priority, changeFrequency: "monthly" }))
}
