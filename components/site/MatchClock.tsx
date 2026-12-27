"use client"
import { useEffect, useRef } from "react"

/** Scroll progress shown as a match clock: 0' at the top, FT at the bottom. */
export function MatchClock() {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const tick = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const minute = Math.round((window.scrollY / Math.max(1, max)) * 91)
      if (ref.current) ref.current.textContent = minute > 90 ? "FT" : minute === 45 ? "HT" : `${minute}’`
    }
    tick()
    window.addEventListener("scroll", tick, { passive: true })
    return () => window.removeEventListener("scroll", tick)
  }, [])
  return <span ref={ref} className="clock" aria-hidden="true">0’</span>
}
