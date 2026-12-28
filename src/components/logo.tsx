import Link from "next/link"
import { cn } from "./cn"

/**
 * Mark: a tile in brand teal with a single wipe-stroke that ends in a small sparkle — "a surface,
 * wiped clean, now shining". One solid-colour mark (not tone-dependent) so it reads the same on
 * light and dark backgrounds; inline SVG keeps colours on the theme tokens, no asset pipeline.
 */
function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9 shrink-0", className)} aria-hidden>
      <rect x="1.5" y="1.5" width="37" height="37" rx="10" className="fill-brand" />
      <path d="M9 28.5c.8-8.4 5-15.6 13.3-18.3" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M29.8 6.2 31.3 9.9 35 11.4 31.3 12.9 29.8 16.6 28.3 12.9 24.6 11.4 28.3 9.9Z"
        className="fill-brand-soft"
      />
    </svg>
  )
}

/** The LuSa Cleaning Services wordmark: the mark above plus the name. Navy on light backgrounds,
 * white on dark bands. */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const text = tone === "light" ? "text-white" : "text-ink"
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)} aria-label="LuSa Cleaning Services home">
      <Mark />
      <span className={cn("font-serif text-[1.3rem] font-bold leading-none tracking-tight", text)}>
        Lu<span className="text-brand-soft" style={tone === "dark" ? { color: "var(--color-brand)" } : undefined}>Sa</span>
        <span className="ml-1.5 hidden text-[0.95rem] font-semibold sm:inline">Cleaning Services</span>
      </span>
    </Link>
  )
}
