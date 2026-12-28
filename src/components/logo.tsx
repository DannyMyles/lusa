import Link from "next/link"
import { cn } from "./cn"

/**
 * Mark: no background tile, just a wipe-stroke that ends in a small sparkle — "a surface, wiped
 * clean, now shining". Tone-aware, since there's no tile of its own to guarantee contrast: the
 * deep teal-blue brand colour on light backgrounds, white on dark bands. Keep in step with
 * public/images/brand/lusa-icon.svg (the favicon), which repeats this mark with literal hex values.
 */
function Mark({ tone, className }: { tone: "dark" | "light"; className?: string }) {
  const stroke = tone === "light" ? "white" : "#0c7a8f"
  const spark = tone === "light" ? "#aee9f5" : "#0c7a8f"
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9 shrink-0", className)} aria-hidden>
      <path d="M8 29.5c.8-9 5-16.7 14.2-19.6" fill="none" stroke={stroke} strokeWidth="4.2" strokeLinecap="round" />
      <path d="M29.5 5 31.4 9.6 36 11.5 31.4 13.4 29.5 18 27.6 13.4 23 11.5 27.6 9.6Z" fill={spark} />
    </svg>
  )
}

/** The LuSa Cleaning Services wordmark: the mark above plus the name. Navy on light backgrounds,
 * white on dark bands. */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const text = tone === "light" ? "text-white" : "text-ink"
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)} aria-label="LuSa Cleaning Services home">
      <Mark tone={tone} />
      <span className={cn("font-serif text-[1.3rem] font-bold leading-none tracking-tight", text)}>
        Lu<span className="text-brand-soft" style={tone === "dark" ? { color: "var(--color-brand)" } : undefined}>Sa</span>
        <span className="ml-1.5 hidden text-[0.95rem] font-semibold sm:inline">Cleaning Services</span>
      </span>
    </Link>
  )
}
