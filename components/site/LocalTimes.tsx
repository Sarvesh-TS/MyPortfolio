"use client"
import { useEffect, useState } from "react"

const show = (timeZone?: string) => new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit", timeZone })

/** The visitor's time next to mine, on a scoreboard. */
export function LocalTimes() {
  const [times, setTimes] = useState<[string, string] | null>(null)
  useEffect(() => {
    const tick = () => setTimes([show(), show("Asia/Kolkata")])
    tick()
    const id = setInterval(tick, 10_000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="score">
      <div><span>Your time</span><b>{times?.[0] ?? "–:––"}</b></div>
      <div><span>My time</span><b>{times?.[1] ?? "–:––"}</b></div>
    </div>
  )
}
