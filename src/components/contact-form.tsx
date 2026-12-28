"use client"

import { useState } from "react"
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react"
import { cn } from "./cn"
import { WhatsAppIcon } from "./icons"
import { services, whatsappLink } from "@/content/site"

const serviceOptions = ["General enquiry", ...services.map((s) => s.title)]

type Values = { name: string; phone: string; email: string; service: string; location: string; preferredDate: string; message: string }
type Errors = Partial<Record<keyof Values, string>>

const initial: Values = { name: "", phone: "", email: "", service: serviceOptions[0], location: "", preferredDate: "", message: "" }

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = "Please enter your name."
  if (!/^(\+?254|0)[17]\d{8}$/.test(v.phone.replace(/[\s-]/g, ""))) e.phone = "Enter a Kenyan mobile number, e.g. 0712 345 678."
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter a valid email address, or leave it blank."
  if (v.location.trim().length < 2) e.location = "Tell us the area you're in."
  if (v.message.trim().length < 3) e.message = "Tell us a bit more about what you need."
  return e
}

/**
 * Posts to /api/enquiry (stored locally until a real backend/email integration exists) and, on
 * success, also offers to continue the same enquiry on WhatsApp — the site's primary channel.
 */
export function ContactForm() {
  const [values, setValues] = useState<Values>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [tried, setTried] = useState(false)
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (tried) setErrors(validate(next))
  }

  const waText = () =>
    `Hello LuSa Cleaning Services,\n\nService: ${values.service}\nLocation: ${values.location.trim()}${values.preferredDate ? `\nPreferred date: ${values.preferredDate}` : ""}\n${values.message.trim()}\n\n${values.name.trim()} · ${values.phone.trim()}`

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setTried(true)
    const errs = validate(values)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(`contact-${first}`)?.focus()
      return
    }
    setStatus("sending")
    try {
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error("request failed")
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  if (status === "sent") {
    return (
      <div className="card flex flex-col items-start gap-4 p-8">
        <span className="grid size-12 place-items-center rounded-full bg-brand-100 text-brand-800">
          <CheckCircle2 className="size-6" aria-hidden />
        </span>
        <div>
          <h3 className="text-xl">Thanks, {values.name.split(" ")[0] || "there"} — we've got your enquiry.</h3>
          <p className="mt-2 text-muted">We'll get back to you with a quotation shortly. For a faster reply, continue on WhatsApp now.</p>
        </div>
        <a href={whatsappLink(waText())} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2.5 bg-brand-100 px-7 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-brand-800 transition-colors hover:bg-brand-200">
          <WhatsAppIcon className="size-5" /> Continue on WhatsApp
        </a>
        <button type="button" onClick={() => { setValues(initial); setErrors({}); setTried(false); setStatus("idle") }} className="text-sm font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-800">
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2" aria-describedby="contact-note">
      <Field id="name" label="Full name" error={errors.name}>
        <input id="contact-name" autoComplete="name" value={values.name} onChange={set("name")} className={input(!!errors.name)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} />
      </Field>
      <Field id="phone" label="Phone number" error={errors.phone}>
        <input id="contact-phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="07XX XXX XXX" value={values.phone} onChange={set("phone")} className={input(!!errors.phone)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "contact-phone-error" : undefined} />
      </Field>
      <Field id="email" label="Email address (optional)" error={errors.email}>
        <input id="contact-email" type="email" autoComplete="email" value={values.email} onChange={set("email")} className={input(!!errors.email)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined} />
      </Field>
      <Field id="service" label="Service required">
        <select id="contact-service" value={values.service} onChange={set("service")} className={input(false)}>
          {serviceOptions.map((t) => <option key={t}>{t}</option>)}
        </select>
      </Field>
      <Field id="location" label="Location" error={errors.location}>
        <input id="contact-location" placeholder="e.g. Kilimani, Nairobi" value={values.location} onChange={set("location")} className={input(!!errors.location)} aria-invalid={!!errors.location} aria-describedby={errors.location ? "contact-location-error" : undefined} />
      </Field>
      <Field id="preferredDate" label="Preferred service date (optional)">
        <input id="contact-preferredDate" type="date" value={values.preferredDate} onChange={set("preferredDate")} className={input(false)} />
      </Field>
      <Field id="message" label="Additional information" error={errors.message} className="sm:col-span-2">
        <textarea id="contact-message" rows={5} value={values.message} onChange={set("message")} placeholder="Tell us about the space and what you need." className={cn(input(!!errors.message), "resize-y py-3.5")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined} />
      </Field>
      {status === "error" && (
        <p className="flex items-center gap-2 text-sm font-medium text-red-700 sm:col-span-2">
          <AlertCircle className="size-4 shrink-0" aria-hidden /> Something went wrong sending your enquiry. Please WhatsApp or call us instead.
        </p>
      )}
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-note" className="text-sm text-muted">We'll reply with a quotation. No payment is taken through this form.</p>
        <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap bg-brand-100 px-7 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-brand-800 transition-colors hover:bg-brand-200 disabled:opacity-60">
          {status === "sending" ? <Loader2 className="size-5 animate-spin" aria-hidden /> : null}
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  )
}

function input(invalid: boolean) {
  return cn(
    "block min-h-13 w-full rounded-lg border bg-mist px-4 text-[1rem] text-ink placeholder:text-muted/70 transition-all focus:bg-white focus:outline-none focus:ring-4",
    invalid ? "border-red-400 focus:border-red-500 focus:ring-red-100" : "border-line focus:border-brand focus:ring-brand-100",
  )
}

function Field({ id, label, error, className, children }: { id: string; label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={`contact-${id}`} className="mb-2 block text-sm font-semibold text-ink">{label}</label>
      {children}
      {error && (
        <p id={`contact-${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-700">
          <AlertCircle className="size-4" aria-hidden /> {error}
        </p>
      )}
    </div>
  )
}
