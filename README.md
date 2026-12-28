# LuSa Cleaning Services — marketing site

Built from the client's brief (28 Dec 2026): a premium, lead-generating website for LuSa Cleaning
Services (cleaning, fumigation, pest control and laundry, Nairobi and its environs). Built on the
same template pattern as the Quality Care / NexaGen / Shamza Care / Risiti sites: Next.js 16,
Tailwind 4, Montserrat (headings) + Inter (body), light square buttons, WhatsApp as the primary
conversion channel.

```bash
npm install
npm run dev   # http://localhost:3310
```

## Structure

- `src/content/site.ts` — every fact on the site: business info, the 14 services (grouped into
  Cleaning / Fumigation & Pest Control / Laundry & Specialised Cleaning), "why choose us", the
  four-step process, service areas and photo credits. No stats, testimonials, certifications or
  years-in-business are shown — the brief forbids inventing them and the client has supplied none.
- `src/app/services/[slug]/page.tsx` — one SEO-friendly page per service (e.g. `/services/
  bedbug-control/`), each with its own "Request This Service" WhatsApp button, statically generated.
- `src/app/api/enquiry/route.ts` — the contact form posts here. There is no CRM or email/SMTP set
  up yet, so submissions are appended to a gitignored `data/enquiries.jsonl`; the confirmation
  screen also offers to continue the same enquiry on WhatsApp. Swap the route for a real backend
  or email integration once credentials exist — the request shape won't need to change.
- `src/components/` — shared UI (header with a Services mega-menu, footer, WhatsApp floating
  widget with quick-reply options, contact form, service card, buttons, legal-page layout).

## Images

Photos are free-licence stock from Unsplash and Pexels (both free for commercial use), chosen per
service so each page shows a real cleaning/pest-control task rather than a generic lifestyle shot.
The hero, the three cleaning-category cards, and the About page use photos of Black/African models
performing the work, since this is a Nairobi business; the pest-control, laundry, carpet and sofa
photos are equipment/task shots without people, because no free, professional, task-led photo of a
Black/African model doing that specific work (fumigating, ironing, steam-cleaning a carpet) turned
up after a fairly thorough search — the closest matches were either face-hidden PPE shots, outdoor
agricultural spraying, or too casual/domestic (e.g. a man ironing his own shirt in a bedroom) for a
premium corporate site. Credits are in `src/content/site.ts`. A few are reused across more than one
service — there was only one usable free photo of pest-control work. These are stand-ins until LuSa
supplies its own photos of its team and work.

## Open items for the client

- **Phone/WhatsApp is real** (`+254 713 983 874`, given 28 Dec 2026). **Email is still a
  placeholder** (`info@lusacleaningservices.co.ke`) in `src/content/site.ts` — replace it once a
  real business inbox exists.
- **No logo file.** The header/footer mark is drawn in CSS/SVG (`src/components/logo.tsx`) until a
  real logo is supplied.
- **No office/depot address**, so the contact page shows a placeholder panel instead of an embedded
  Google Map. Add the real address and swap in a map once confirmed.
- **Operating hours** on the contact page (Mon–Sat 7am–7pm, Sun by appointment) are a reasonable
  placeholder, not confirmed by the client.
- **No backend yet** for the contact form (see `src/app/api/enquiry/route.ts` above) — enquiries
  only reach a local file until this is wired to a real system.
- **No testimonials, certifications or years-in-business** are shown, per the brief. Add them only
  once the client supplies genuine ones.
- Domain (`NEXT_PUBLIC_SITE_URL`), social media accounts, and a privacy/terms legal review are
  still needed before launch.
# lusa
