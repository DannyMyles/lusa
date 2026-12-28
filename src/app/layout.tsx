import type { Metadata, Viewport } from "next"
import { Inter, Montserrat } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppWidget } from "@/components/whatsapp-widget"
import { site } from "@/content/site"

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap" })
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "LuSa Cleaning Services – Cleaning, Fumigation & Pest Control in Nairobi", template: "%s | LuSa Cleaning Services" },
  description: site.description,
  applicationName: site.name,
  icons: { icon: "/images/brand/lusa-icon.svg" },
  openGraph: { type: "website", siteName: site.name, locale: "en_KE", images: [{ url: "/images/photos/cleaner-wiping-table.jpg", width: 1600, height: 2400 }] },
}

export const viewport: Viewport = { themeColor: "#0b2032" }

/**
 * LocalBusiness structured data limited to facts the client has actually confirmed (name, what we
 * do, service area, phone). Email and a street address are still placeholders (see
 * src/content/site.ts), so they're deliberately left out until the client confirms them.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  telephone: site.phone.display,
  areaServed: { "@type": "City", name: "Nairobi" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" className={`${inter.variable} ${montserrat.variable}`}>
      <body>
        <a href="#main" className="sr-only z-[60] rounded-lg bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppWidget />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
