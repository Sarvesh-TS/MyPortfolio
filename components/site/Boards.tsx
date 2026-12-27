"use client"
import { useEffect, useRef } from "react"

const words = ["Websites", "Online stores", "SEO", "Google Ads", "Meta Ads", "Lead follow-up", "Booking reminders", "CRM setup", "Weekly reports"]

/** Pitchside advertising boards. They slide as you scroll, never on their own. */
export function Boards() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const slide = () => {
      const el = ref.current
      if (!el) return
      const top = el.parentElement!.getBoundingClientRect().top
      if (top > window.innerHeight || top < -120) return
      el.style.transform = `translate3d(${-((window.innerHeight - top) * 0.7) % (el.scrollWidth / 3)}px, 0, 0)`
    }
    slide()
    window.addEventListener("scroll", slide, { passive: true })
    return () => window.removeEventListener("scroll", slide)
  }, [])
  return (
    <div className="boards" aria-hidden="true">
      <div ref={ref}>{[0, 1, 2].flatMap((n) => words.map((w) => <span key={n + w}>{w}</span>))}</div>
    </div>
  )
}
