"use client"
import { useCallback, useEffect, useRef, useState } from "react"

const plays = [
  { name: "New enquiry", steps: ["Someone fills in your form", "Details checked and tidied", "Saved to your CRM", "You get a message", "They get a reply"], note: "The enquiry is answered while you’re asleep, in a meeting or on a job. You pick it up from there." },
  { name: "Booking", steps: ["Customer picks a slot", "Calendar updated", "Reminder goes out", "Invoice sent", "Review requested"], note: "Fewer no-shows, and nobody on your team has to remember to chase." },
  { name: "Ad lead", steps: ["Lead arrives from an ad", "Matched to its campaign", "Sorted by fit", "Passed to the right person", "Cost per lead logged"], note: "You see which ads bring customers, and which only bring clicks." },
  { name: "Weekly report", steps: ["Numbers pulled from your tools", "Compared with last week", "Summary written", "Sent to your inbox", "Problems flagged"], note: "Monday starts with the answer instead of an hour of copying between tabs." },
]

type Point = [number, number]
const wide: Point[] = [[10, 26], [30, 60], [50, 22], [70, 60], [90, 26]]
const tall: Point[] = [[30, 7], [70, 26], [30, 45], [70, 64], [30, 83]]

// Each pass bends a little, like a real one.
const bend = (a: Point, b: Point, i: number, up: boolean): Point =>
  up ? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 5] : [(a[0] + b[0]) / 2 + (i % 2 ? 6 : -6), (a[1] + b[1]) / 2]
const route = (pts: Point[], flat: boolean) =>
  pts.slice(1).reduce((d, b, i) => { const c = bend(pts[i], b, i, !flat); return `${d}Q${c} ${b}` }, `M${pts[0]}`)

const PASS = 620, HOLD = 420

export function Playbook() {
  const [active, setActive] = useState(0)
  const [at, setAt] = useState(4) // last step the ball has reached
  const field = useRef<HTMLDivElement>(null)
  const runner = useRef<HTMLImageElement>(null)
  const raf = useRef(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const run = useCallback(() => {
    cancelAnimationFrame(raf.current)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setAt(4)
    setAt(0)
    let shown = 0
    const t0 = performance.now()
    const frame = (now: number) => {
      const t = Math.max(0, now - t0)
      const leg = Math.min(4, Math.floor(t / (PASS + HOLD)))
      const pts = window.innerWidth < 896 ? tall : wide
      const flat = pts === tall
      let p = pts[leg]
      const into = t - leg * (PASS + HOLD) - HOLD
      if (leg < 4 && into > 0) {
        const k = into / PASS, e = k * k * (3 - 2 * k)
        const a = pts[leg], b = pts[leg + 1], c = bend(a, b, leg, !flat)
        p = [0, 1].map((i) => (1 - e) ** 2 * a[i] + 2 * e * (1 - e) * c[i] + e * e * b[i]) as Point
      }
      const el = runner.current
      if (el) { el.style.left = `${p[0]}%`; el.style.top = `${p[1]}%`; el.style.transform = `rotate(${t * 0.5}deg)`; el.style.opacity = leg === 4 ? "0" : "1" }
      if (leg !== shown) { shown = leg; setAt(leg) }
      if (leg < 4) raf.current = requestAnimationFrame(frame)
    }
    raf.current = requestAnimationFrame(frame)
  }, [])

  // Play once when the board first comes into view.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run() } }, { threshold: 0.5 })
    io.observe(field.current!)
    return () => { io.disconnect(); cancelAnimationFrame(raf.current) }
  }, [run])

  const choose = (i: number) => { setActive(i); run() }
  const play = plays[active]

  return (
    <div className="board">
      <div className="tabs" role="tablist" aria-label="Automation examples" onKeyDown={(e) => {
        const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
        if (!step) return
        const next = (active + step + plays.length) % plays.length
        choose(next); tabs.current[next]?.focus()
      }}>
        {plays.map((p, i) => (
          <button key={p.name} ref={(el) => { tabs.current[i] = el }} type="button" role="tab" id={`play-${i}`} aria-controls="play" aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => choose(i)}>{p.name}</button>
        ))}
      </div>
      <div id="play" role="tabpanel" aria-labelledby={`play-${active}`}>
        <div className="field" ref={field}>
          <svg className="wide" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={route(wide, false)} /></svg>
          <svg className="tall" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={route(tall, true)} /></svg>
          <ol>
            {play.steps.map((s, i) => (
              <li key={i} data-n={i + 1} className={i <= at ? (i === at ? "hit now" : "hit") : undefined} style={{ "--x": `${wide[i][0]}%`, "--y": `${wide[i][1]}%`, "--mx": `${tall[i][0]}%`, "--my": `${tall[i][1]}%` } as React.CSSProperties}>{s}</li>
            ))}
          </ol>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={runner} className="runner" src="/ball/poster.webp" alt="" style={{ opacity: 0 }} />
        </div>
        <footer>
          <p>{play.note}</p>
          <button type="button" className="btn line" onClick={run}>Run it again</button>
        </footer>
      </div>
    </div>
  )
}
