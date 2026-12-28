"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { cn } from "./cn"

export type Slide = { image: string; alt: string; caption: string }

const INTERVAL = 6000

/** Full-bleed crossfading photographs with a slow zoom, as on the Quality Care site. Stops moving
 * for reduced-motion visitors. Used behind the homepage hero so one photo doesn't have to carry
 * every service the brief asks for (cleaning, fumigation, laundry). */
export function HeroSlideshow({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce || slides.length < 2) return
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL)
    return () => window.clearTimeout(t)
  }, [index, reduce, slides.length])

  const current = slides[index]

  return (
    <div className="absolute inset-0 -z-20 overflow-hidden bg-night">
      <AnimatePresence initial={false}>
        <motion.div
          key={current.image}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        >
          <Image src={current.image} alt={current.alt} fill priority={index === 0} sizes="100vw" className="animate-kenburns object-cover object-[65%_35%]" />
        </motion.div>
      </AnimatePresence>
      {/* Fetch the next photo early, so the crossfade never shows an empty frame. */}
      {slides.length > 1 && <Image src={slides[(index + 1) % slides.length].image} alt="" fill sizes="100vw" className="pointer-events-none -z-10 object-cover opacity-0" aria-hidden />}

      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/60 to-night/20" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-night/85 via-night/40 to-transparent" />

      <div className="absolute bottom-8 right-6 z-10 hidden items-center gap-4 sm:right-10 md:flex lg:right-16">
        <p className="text-right text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/70" aria-live="polite">
          {current.caption}
        </p>
        <div className="flex gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.image}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}: ${s.caption}`}
              aria-current={i === index}
              className="group grid h-8 w-6 place-items-center"
            >
              <span className={cn("h-px w-full transition-colors duration-500", i === index ? "bg-white" : "bg-white/35 group-hover:bg-white/70")} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
