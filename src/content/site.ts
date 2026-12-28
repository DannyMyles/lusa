/**
 * LuSa Cleaning Services — cleaning, laundry, fumigation and pest control across Nairobi and its
 * environs. Built from the client's brief (28 Dec 2026). Phone/WhatsApp is the real business line
 * (given 28 Dec 2026); email and physical address are not yet confirmed, so those two remain
 * placeholders below. Do not add testimonials, certifications, awards, years of experience or
 * customer counts: the client has supplied none, and the brief forbids inventing them.
 */

export const site = {
  name: "LuSa Cleaning Services",
  tagline: "Cleaning, Fumigation & Pest Control",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lusacleaningservices.co.ke",
  description:
    "Professional cleaning, fumigation, pest control and laundry services across Nairobi and its environs. Residential, commercial and move-in/move-out cleaning, bedbug and cockroach treatment, carpet and sofa cleaning — book on WhatsApp or request a free quote.",
  purpose: "Experience a cleaner, healthier and fresher space.",
  /** Placeholder until the client supplies a real business email. */
  email: "info@lusacleaningservices.co.ke",
  phone: { display: "+254 713 983 874", short: "0713 983 874", href: "tel:+254713983874" },
  whatsapp: "254713983874",
  areaServed: "Nairobi and its environs, Kenya",
}

export const whatsappLink = (text?: string) => `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`

export type CategoryId = "cleaning" | "pest-control" | "laundry"

export const categories: { id: CategoryId; title: string; lead: string; text: string; photo: keyof typeof photos }[] = [
  {
    id: "cleaning",
    title: "Cleaning Services",
    lead: "Residential & commercial",
    text: "Homes, offices and move-in/move-out cleans, done thoroughly and on schedule.",
    photo: "homeCleaning",
  },
  {
    id: "pest-control",
    title: "Fumigation & Pest Control",
    lead: "Bedbugs, cockroaches, termites & rodents",
    text: "Treatments for the pests that actually trouble Nairobi homes and offices.",
    photo: "fumigationTech",
  },
  {
    id: "laundry",
    title: "Laundry & Specialised Cleaning",
    lead: "Carpets, sofas, mattresses & laundry",
    text: "The deep-clean jobs that need the right equipment, not just a cloth.",
    photo: "carpetCleaning",
  },
]

export type ServiceIcon =
  | "home" | "office" | "sparkles" | "move" | "construction"
  | "fumigation" | "bedbug" | "cockroach" | "termite" | "rodent"
  | "laundry" | "carpet" | "sofa" | "mattress"

export type Service = {
  slug: string
  category: CategoryId
  title: string
  short: string
  summary: string
  benefits: string[]
  suitableFor: string[]
  icon: ServiceIcon
  photo: keyof typeof photos
}

export const services: Service[] = [
  // Cleaning Services
  {
    slug: "house-cleaning",
    category: "cleaning",
    title: "Residential Cleaning",
    short: "House & apartment cleaning",
    summary:
      "Routine or one-off cleaning for houses and apartments — kitchens, bathrooms, living areas and bedrooms left spotless, dusted and sanitised.",
    benefits: [
      "Kitchens, bathrooms, floors, surfaces and dusting covered every visit",
      "One-off cleans or a regular schedule, whichever suits your home",
      "Our cleaners bring their own equipment and cleaning products",
    ],
    suitableFor: ["Houses and apartments", "Busy households wanting a regular clean", "Landlords preparing a unit between tenants"],
    icon: "home",
    photo: "homeCleaning",
  },
  {
    slug: "office-cleaning",
    category: "cleaning",
    title: "Commercial & Office Cleaning",
    short: "Offices & commercial spaces",
    summary:
      "Daily, weekly or one-off cleaning for offices and commercial premises, scheduled around your working hours so your business is never disrupted.",
    benefits: [
      "Workstations, washrooms, floors and communal areas cleaned to a set checklist",
      "Scheduled before, after or around office hours",
      "Flexible contracts for daily, weekly or on-demand cleaning",
    ],
    suitableFor: ["Offices", "Retail and commercial premises", "Shared and co-working spaces"],
    icon: "office",
    photo: "officeCleaning",
  },
  {
    slug: "deep-cleaning",
    category: "cleaning",
    title: "Deep Cleaning",
    short: "A thorough, top-to-bottom clean",
    summary:
      "A more thorough clean than a routine visit — grout, skirting boards, behind appliances, inside cabinets and every corner a quick clean skips.",
    benefits: [
      "Every room cleaned top to bottom, including the spots routine cleaning misses",
      "Good for a seasonal reset or before hosting guests",
      "Kitchen and bathroom grime, grease and limescale tackled properly",
    ],
    suitableFor: ["Homes overdue for a thorough clean", "Before or after hosting an event", "Anyone wanting to reset their space"],
    icon: "sparkles",
    photo: "deepCleaning",
  },
  {
    slug: "move-in-move-out-cleaning",
    category: "cleaning",
    title: "Move-In / Move-Out Cleaning",
    short: "For tenants, landlords & agents",
    summary:
      "A full clean before you move into a new place, or after you move out, so the space is ready to hand over — or ready to live in.",
    benefits: [
      "Empty-unit cleaning, so every surface and corner is reachable",
      "Helps tenants recover deposits and landlords turn units around faster",
      "Kitchens and bathrooms cleaned to a move-in standard",
    ],
    suitableFor: ["Tenants moving in or out", "Landlords and letting agents", "Property managers between tenancies"],
    icon: "move",
    photo: "moveCleaning",
  },
  {
    slug: "post-construction-cleaning",
    category: "cleaning",
    title: "Post-Construction Cleaning",
    short: "After building or renovation work",
    summary:
      "Builders' dust, paint splatter and debris cleared after construction or renovation, so the space is ready to use or hand over.",
    benefits: [
      "Removes construction dust from floors, surfaces, fittings and windows",
      "Paint splashes, sticker residue and debris cleared",
      "Scheduled to fit your project's handover date",
    ],
    suitableFor: ["New-build handovers", "Renovation and remodelling projects", "Contractors and site managers"],
    icon: "construction",
    photo: "postConstruction",
  },
  // Fumigation & Pest Control
  {
    slug: "fumigation",
    category: "pest-control",
    title: "General Fumigation",
    short: "Whole-space pest treatment",
    summary:
      "A full fumigation treatment for homes, offices and commercial premises, targeting the pests present and treating the space as a whole.",
    benefits: [
      "Covers the full space, not just the areas pests have been seen",
      "Products applied by trained technicians",
      "Advice given on preparing the space before treatment and re-entry times after",
    ],
    suitableFor: ["Homes and apartments", "Offices and commercial premises", "Landlords between tenancies"],
    icon: "fumigation",
    photo: "fumigationTech",
  },
  {
    slug: "bedbug-control",
    category: "pest-control",
    title: "Bedbug Extermination",
    short: "Treatment for bedbug infestations",
    summary:
      "Targeted treatment for bedbugs in mattresses, bed frames, sofas and the cracks and seams they hide in, with a follow-up to confirm the problem is cleared.",
    benefits: [
      "Treats mattresses, bed frames, sofas and skirting where bedbugs hide",
      "Reduces the chance of the infestation returning",
      "Guidance given on laundering bedding and preparing the room",
    ],
    suitableFor: ["Homes with an active bedbug problem", "Hostels, guesthouses and rentals", "Offices with upholstered furniture affected"],
    icon: "bedbug",
    photo: "bedbugTreatment",
  },
  {
    slug: "cockroach-control",
    category: "pest-control",
    title: "Cockroach Control",
    short: "Kitchens, drains & hidden cracks",
    summary:
      "Treatment targeting cockroaches where they breed and hide — kitchens, drains, cracks and crevices — rather than only where they're seen.",
    benefits: [
      "Treats breeding areas, not just visible cockroaches",
      "Safe for use in kitchens and food-preparation areas when applied correctly",
      "Suited to both homes and commercial kitchens",
    ],
    suitableFor: ["Homes and kitchens", "Restaurants and food premises", "Offices and commercial buildings"],
    icon: "cockroach",
    photo: "pestTreatment",
  },
  {
    slug: "termite-control",
    category: "pest-control",
    title: "Termite Control",
    short: "Protecting timber & structures",
    summary:
      "Treatment for termite infestations in and around buildings, aimed at protecting timber, furniture and the structure itself from further damage.",
    benefits: [
      "Targets termite colonies in and around the structure",
      "Helps protect timber, furniture and fittings from further damage",
      "Advice given on signs to watch for after treatment",
    ],
    suitableFor: ["Homes with visible termite damage or mud tubes", "Offices and commercial buildings", "Landlords doing preventive treatment"],
    icon: "termite",
    photo: "pestTreatment",
  },
  {
    slug: "rodent-control",
    category: "pest-control",
    title: "Rodent & Rat Control",
    short: "Rats & mice, indoors and out",
    summary:
      "Control measures for rats and mice around homes, offices and commercial premises, including entry points where they get in.",
    benefits: [
      "Addresses entry points as well as active rodent activity",
      "Suited to homes, kitchens, stores and commercial premises",
      "Guidance given on keeping rodents from returning",
    ],
    suitableFor: ["Homes and compounds", "Stores, kitchens and warehouses", "Offices and commercial premises"],
    icon: "rodent",
    photo: "pestTreatment",
  },
  // Laundry & Specialised Cleaning
  {
    slug: "laundry",
    category: "laundry",
    title: "Laundry Services",
    short: "Washing, drying & folding",
    summary:
      "Washing, drying, ironing and folding for households and businesses, picked up and returned on a schedule that works for you.",
    benefits: [
      "Washing, drying, ironing and folding handled for you",
      "Suited to households, guesthouses and small businesses",
      "Flexible one-off or regular laundry collections",
    ],
    suitableFor: ["Busy households", "Guesthouses and short-let apartments", "Offices and small businesses"],
    icon: "laundry",
    photo: "laundryService",
  },
  {
    slug: "carpet-cleaning",
    category: "laundry",
    title: "Carpet Cleaning",
    short: "Deep-cleaned, fully dried carpets",
    summary:
      "Deep cleaning for carpets and rugs that lifts dirt, stains and odours embedded in the fibres, with proper drying so they're ready to use again.",
    benefits: [
      "Lifts embedded dirt, stains and odours, not just surface dust",
      "Suited to homes, offices and commercial carpeted areas",
      "Carpets left properly cleaned and dried",
    ],
    suitableFor: ["Homes with carpeted rooms", "Offices and boardrooms", "Landlords between tenancies"],
    icon: "carpet",
    photo: "carpetCleaning",
  },
  {
    slug: "sofa-upholstery-cleaning",
    category: "laundry",
    title: "Sofa & Upholstery Cleaning",
    short: "Sofas, chairs & fabric furniture",
    summary:
      "Cleaning for sofas, armchairs and fabric-covered furniture that removes dirt, stains and odours without soaking the upholstery.",
    benefits: [
      "Treats stains and odours built up in daily use",
      "Suited to fabric sofas, armchairs and office seating",
      "Furniture left clean and properly dried",
    ],
    suitableFor: ["Homes with fabric sofas and chairs", "Offices and waiting areas", "Guesthouses and short-let apartments"],
    icon: "sofa",
    photo: "sofaCleaning",
  },
  {
    slug: "mattress-cleaning",
    category: "laundry",
    title: "Mattress Cleaning",
    short: "Deep-cleaned & sanitised mattresses",
    summary:
      "Deep cleaning for mattresses that lifts dust, stains and odours and leaves them properly dried and ready to sleep on again.",
    benefits: [
      "Removes dust, stains and odours built up over time",
      "A useful step after bedbug treatment or before a new tenant moves in",
      "Mattresses left clean and properly dried, not damp",
    ],
    suitableFor: ["Homes and bedrooms", "Guesthouses, hostels and short-lets", "After a bedbug treatment"],
    icon: "mattress",
    photo: "bedbugTreatment",
  },
]

export const servicesIn = (c: CategoryId) => services.filter((s) => s.category === c)
export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)
export const categoryOf = (c: CategoryId) => categories.find((cat) => cat.id === c)!

/** The logo links home, so the menu has no "Home" item. */
export const nav = [
  { label: "About", href: "/about-us/" },
  { label: "Services", href: "/services/" },
  { label: "Contact", href: "/contact-us/" },
]

/** The menu's main button: request a quote on WhatsApp. */
export const getQuote = { label: "Get a Free Quote", text: "Hello LuSa Cleaning Services, I'd like a free quote for: " }
export const bookOnWhatsapp = { label: "Chat With Us on WhatsApp", text: "Hello LuSa Cleaning Services, " }

/** Why choose LuSa — general, honest points; no stats, awards or years invented. */
export const whyChoose = [
  { title: "Professional & reliable", text: "Appointments kept and jobs completed to the standard agreed, every time." },
  { title: "Experienced cleaning personnel", text: "Cleaners and technicians who know how to treat different surfaces, fabrics and pests correctly." },
  { title: "Affordable & competitive pricing", text: "Clear quotes before any work begins, with pricing that reflects the job, not guesswork." },
  { title: "Quality products & equipment", text: "Proper cleaning products and pest-control treatments, suited to the job and the space." },
  { title: "Convenient scheduling", text: "Book a time that works for your home or business, including evenings and weekends." },
  { title: "Residential & commercial", text: "The same standard of work whether it's a one-bedroom apartment or a full office floor." },
]

/** Four-step process, as the brief asks for. */
export const steps = [
  { title: "Contact us", text: "Call, WhatsApp or fill in the contact form with what you need." },
  { title: "Tell us what you need", text: "Share the service, the space and your preferred dates so we understand the job." },
  { title: "Receive a quotation", text: "We get back to you with a clear quote before any work begins." },
  { title: "Schedule your service", text: "Pick a time that works for you and we take it from there." },
]

/** "Who we are": general and honest, with nothing invented about history, size or awards. */
export const about = {
  title: "A cleaning and pest-control team for Nairobi homes and businesses.",
  body: [
    "LuSa Cleaning Services provides cleaning, fumigation, pest control and laundry services across Nairobi and its environs — for homes, offices and commercial premises that need the job done properly, not just quickly.",
    "Every booking starts with understanding what the space actually needs, whether that's a routine clean, a full fumigation, or getting a mattress or sofa properly cleaned. We bring our own equipment and products, agree the work and the price upfront, and get on with it.",
  ],
  mission: "To give every home and business we work with a cleaner, healthier and more comfortable space, through reliable and thorough service.",
  vision: "To be a cleaning and pest-control provider that Nairobi homes and businesses turn to first, because the job is always done right.",
}

export type ServiceArea = { name: string }
export const serviceAreas: ServiceArea[] = [
  { name: "Nairobi CBD" }, { name: "Westlands" }, { name: "Kilimani" }, { name: "Lavington" },
  { name: "Karen" }, { name: "Langata" }, { name: "South B & South C" }, { name: "Embakasi" },
  { name: "Ruaka & Kiambu Road" }, { name: "Ruiru" }, { name: "Rongai" }, { name: "Thika Road corridor" },
]

/**
 * Photographs: free-licence Unsplash stock (Unsplash License: free for commercial use, no
 * attribution legally required; photographers credited anyway), chosen per service so each page
 * shows a real cleaning or pest-control task rather than a generic lifestyle shot. Some photos are
 * reused across more than one key — there was only one good free photo of pest-control work, for
 * instance. Stand-ins until LuSa supplies its own photos of its team and work.
 */
export const photos = {
  heroCleaning: { src: "/images/photos/cleaner-wiping-table.jpg", alt: "A cleaner in rubber gloves wiping down a table in a modern living room", credit: "Tima Miroshnichenko on Pexels" },
  homeCleaning: { src: "/images/photos/team-cleaning-kitchen.jpg", alt: "Two cleaners working a home: one vacuuming the dining area, one wiping a cabinet from a step stool", credit: "Tima Miroshnichenko on Pexels" },
  officeCleaning: { src: "/images/photos/office-cleaner-portrait.jpg", alt: "A uniformed cleaner holding a vacuum hose, a colleague cleaning in the background", credit: "Tima Miroshnichenko on Pexels" },
  deepCleaning: { src: "/images/photos/cleaner-scrubbing-bucket.jpg", alt: "A cleaner in rubber gloves scrubbing a surface beside a cleaning bucket", credit: "Tima Miroshnichenko on Pexels" },
  moveCleaning: { src: "/images/photos/empty-apartment.jpg", alt: "An empty apartment room with a wooden floor, ready to be cleaned", credit: "Christian Lue on Unsplash" },
  postConstruction: { src: "/images/photos/cleaning-supplies.jpg", alt: "Cleaning products and tools laid out ready for a post-construction clean", credit: "James Lo on Unsplash" },
  fumigationTech: { src: "/images/photos/pest-control-spray.jpg", alt: "A technician holding a sprayer used for pest-control treatment", credit: "MESTO Sprayers on Unsplash" },
  bedbugTreatment: { src: "/images/photos/pest-control-spray.jpg", alt: "A technician holding a sprayer used for a targeted pest treatment", credit: "MESTO Sprayers on Unsplash" },
  pestTreatment: { src: "/images/photos/pest-control-spray.jpg", alt: "A technician holding a sprayer used for pest-control treatment", credit: "MESTO Sprayers on Unsplash" },
  laundryService: { src: "/images/photos/laundry-machine.jpg", alt: "Laundry tumbling in a commercial washing machine", credit: "Alisha D on Unsplash" },
  carpetCleaning: { src: "/images/photos/carpet-cleaning.jpg", alt: "A technician in protective gear steam-cleaning a carpet", credit: "California Steam & Dry Carpet Cleaning on Unsplash" },
  sofaCleaning: { src: "/images/photos/sofa-cleaning.jpg", alt: "A technician using an upholstery cleaning tool on a fabric sofa", credit: "Giorgio Trovato on Unsplash" },
  about1: { src: "/images/photos/cleaning-supplies.jpg", alt: "Cleaning products and tools laid out ready for a job", credit: "James Lo on Unsplash" },
  about2: { src: "/images/photos/cleaner-vacuuming-living-room.jpg", alt: "A cleaner vacuuming a living room floor", credit: "Tima Miroshnichenko on Pexels" },
  contact: { src: "/images/photos/cleaner-wiping-table.jpg", alt: "A cleaner in rubber gloves wiping down a table in a modern living room", credit: "Tima Miroshnichenko on Pexels" },
}

/** Homepage hero slideshow: one photo per main category, so the hero isn't carrying only one
 * service (cleaning, fumigation and laundry all get a turn, as the brief's services span all three). */
export const heroSlides = [
  { image: photos.heroCleaning.src, alt: photos.heroCleaning.alt, caption: "Residential cleaning" },
  { image: photos.officeCleaning.src, alt: photos.officeCleaning.alt, caption: "Office cleaning" },
  { image: photos.fumigationTech.src, alt: photos.fumigationTech.alt, caption: "Fumigation & pest control" },
  { image: photos.carpetCleaning.src, alt: photos.carpetCleaning.alt, caption: "Carpet cleaning" },
  { image: photos.laundryService.src, alt: photos.laundryService.alt, caption: "Laundry services" },
]
