"use client"
import { useEffect, useRef } from "react"

/**
 * The goal at the end of the homepage, and the penalty game inside it.
 * PitchBall sends "goal-in" when the scrolling ball arrives. After that a click
 * sends "shot", which PitchBall animates while this file handles the keeper.
 */

const FLIGHT = 520 // ms from kick to goal line; PitchBall uses the same value
export interface Shot { x: number; y: number; saved: boolean }

export function GoalNet() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const shootRef = useRef<HTMLButtonElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!, button = shootRef.current!, text = textRef.current!
    const ctx = canvas.getContext("2d")!
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const css = getComputedStyle(document.documentElement)
    const color = (n: string) => css.getPropertyValue(n)
    let raf = 0, visible = false, ready = false
    let hit = { at: -1e9, x: 0.79, y: 0.36 }
    let dive: { at: number; x: number; y: number } | null = null
    let shots = 0, goals = 0, busy = false
    let bits: { x: number; y: number; vx: number; vy: number; c: string; r: number }[] = []
    let last = 0

    const keeper = (w: number, h: number, now: number) => {
      const u = h * 0.105 // body unit
      const ground = h * 0.93
      let x = 0.5 * w + Math.sin(now / 520) * w * 0.035, y = ground, lean = 0, reach = 0
      if (dive) {
        const t = Math.min(1, (now - dive.at) / FLIGHT), back = Math.max(0, Math.min(1, (now - dive.at - 1150) / 450))
        const k = (1 - (1 - t) ** 3) * (1 - back)
        const dx = dive.x * w - 0.5 * w
        lean = Math.max(-1.35, Math.min(1.35, dx / (w * 0.2))) * k
        reach = k
        x = 0.5 * w + (dx - Math.sin(lean) * u * 5.2) * k
        y = ground - Math.max(0, ground - dive.y * h - Math.cos(lean) * u * 5.6) * k
      }
      ctx.save()
      ctx.translate(x, y); ctx.rotate(lean)
      ctx.lineCap = "round"; ctx.lineJoin = "round"
      const limb = (c: string, width: number, ...p: [number, number][]) => {
        ctx.strokeStyle = c; ctx.lineWidth = width * u; ctx.beginPath()
        p.forEach(([a, b], i) => (i ? ctx.lineTo(a * u, b * u) : ctx.moveTo(a * u, b * u))); ctx.stroke()
      }
      const bounce = dive ? 0 : Math.abs(Math.sin(now / 260)) * 0.12
      const skin = "#a8683f", kit = color("--card"), dark = "#08150f"
      limb(skin, 0.5, [-0.45, -1.9], [-0.75, -0.95], [-0.7, 0]); limb(skin, 0.5, [0.45, -1.9], [0.75, -0.95], [0.7, 0])
      limb(dark, 0.6, [-0.72, -0.5], [-0.7, 0]); limb(dark, 0.6, [0.72, -0.5], [0.7, 0])
      limb(dark, 1, [-0.4, -2.1], [-0.55, -1.5]); limb(dark, 1, [0.4, -2.1], [0.55, -1.5])
      limb(kit, 1.5, [0, -3.5 - bounce], [0, -2.5 - bounce])
      const up = 0.25 + reach * 0.75
      const hand = (s: number): [number, number] => [s * (1.75 - reach * 1.25), -3.2 - up * 2.4 - bounce]
      const elbow = (s: number): [number, number] => [s * (1.55 - reach * 0.75), -3.3 - up * 0.9 - bounce]
      for (const s of [-1, 1]) {
        limb(kit, 0.6, [s * 0.6, -3.7 - bounce], elbow(s), hand(s))
        ctx.fillStyle = color("--chalk"); ctx.beginPath(); ctx.arc(hand(s)[0] * u, hand(s)[1] * u, 0.48 * u, 0, 7); ctx.fill()
      }
      ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(0, (-4.75 - bounce) * u, 0.56 * u, 0, 7); ctx.fill()
      ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(0, (-4.88 - bounce) * u, 0.58 * u, Math.PI, 0); ctx.fill()
      ctx.restore()
    }

    const draw = (now = performance.now()) => {
      const dt = Math.min(0.04, (now - last) / 1000 || 0); last = now
      const w = canvas.clientWidth, h = canvas.clientHeight
      const dpr = Math.min(window.devicePixelRatio, 2)
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr) }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const age = (now - hit.at) / 1000
      const push = still || age < 0 ? 0 : Math.exp(-age * 2.2) * Math.cos(age * 11) * w * 0.04
      const post = Math.max(4, w * 0.009)
      const front = { l: post, r: w - post, t: post, b: h }
      const back = { l: w * 0.09, r: w * 0.91, t: h * 0.17, b: h * 0.86 }
      const cx = w * hit.x, cy = h * hit.y, reach = w * 0.13
      const bend = (x: number, y: number): [number, number] => {
        const dx = x - cx, dy = y - cy
        const f = Math.exp(-(dx * dx + dy * dy) / (2 * reach * reach)) * push
        return [x + (dx / reach) * f, y + (dy / reach) * f - f * 0.7]
      }
      const strand = (x1: number, y1: number, x2: number, y2: number) => {
        for (let i = 0; i <= 20; i++) {
          const [x, y] = bend(x1 + ((x2 - x1) * i) / 20, y1 + ((y2 - y1) * i) / 20)
          i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
        }
      }
      ctx.strokeStyle = "rgba(243,248,241,0.5)"; ctx.lineWidth = 1; ctx.lineCap = "butt"
      ctx.beginPath()
      const cols = w < 520 ? 14 : 26, rows = w < 520 ? 6 : 10
      for (let i = 0; i <= cols; i++) {
        const t = i / cols, xb = back.l + (back.r - back.l) * t
        strand(xb, back.t, xb, back.b)
        strand(front.l + (front.r - front.l) * t, front.t, xb, back.t)
      }
      for (let j = 0; j <= rows; j++) {
        const t = j / rows, yb = back.t + (back.b - back.t) * t, yf = front.t + (front.b - front.t) * t
        strand(back.l, yb, back.r, yb); strand(front.l, yf, back.l, yb); strand(front.r, yf, back.r, yb)
      }
      for (const t of [0.33, 0.66]) {
        const l = front.l + (back.l - front.l) * t, r = front.r + (back.r - front.r) * t
        const top = front.t + (back.t - front.t) * t, bottom = front.b + (back.b - front.b) * t
        strand(l, top, r, top); strand(l, top, l, bottom); strand(r, top, r, bottom)
      }
      ctx.stroke()
      if (ready) keeper(w, h, now)
      ctx.strokeStyle = color("--ink"); ctx.lineWidth = post; ctx.lineJoin = "round"
      ctx.beginPath(); ctx.moveTo(front.l, h); ctx.lineTo(front.l, front.t); ctx.lineTo(front.r, front.t); ctx.lineTo(front.r, h); ctx.stroke()

      bits = bits.filter((b) => b.y < h + 10)
      for (const b of bits) {
        b.vy += h * 1.9 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += dt * 9
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); ctx.fillStyle = b.c; ctx.fillRect(-4, -3, 8, 6 * Math.abs(Math.cos(b.r))); ctx.restore()
      }
      raf = visible && !still && (ready || age < 2.6) ? requestAnimationFrame(draw) : 0
    }
    const wake = () => { if (!raf) { last = performance.now(); draw() } }

    const arrive = () => {
      hit = { at: performance.now(), x: 0.79, y: 0.36 }
      if (!ready) window.setTimeout(() => {
        ready = true
        button.hidden = false
        text.textContent = "Your turn. Tap anywhere in the goal to take a penalty."
        wake()
      }, 700)
      wake()
    }

    const timers: number[] = []
    const after = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms))
    const shoot = (e: MouseEvent) => {
      if (busy || !ready) return
      busy = true
      const box = canvas.getBoundingClientRect()
      const keyboard = e.detail === 0
      const x = keyboard ? 0.14 + Math.random() * 0.72 : (e.clientX - box.left) / box.width
      const y = keyboard ? 0.2 + Math.random() * 0.55 : (e.clientY - box.top) / box.height
      const tx = Math.min(0.94, Math.max(0.06, x)), ty = Math.min(0.84, Math.max(0.14, y))
      // First one always goes in. After that he saves about three in ten,
      // and otherwise dives somewhere the ball isn't.
      const saved = shots > 0 && Math.random() < 0.3
      const far = ([[0.15, 0.35], [0.17, 0.72], [0.5, 0.35], [0.83, 0.72], [0.85, 0.35]] as const).filter(([a]) => Math.abs(a - tx) > 0.27)
      const [gx, gy] = far[Math.floor(Math.random() * far.length)]
      dive = { at: performance.now(), x: saved ? tx : gx, y: saved ? ty : gy }
      window.dispatchEvent(new CustomEvent<Shot>("shot", { detail: { x: tx, y: ty, saved } }))
      text.textContent = " "
      after(FLIGHT, () => {
        shots++
        if (!saved) {
          goals++
          hit = { at: performance.now(), x: tx, y: ty }
          const w = canvas.clientWidth, h = canvas.clientHeight, palette = [color("--card"), color("--chalk"), "#39b36f"]
          bits = Array.from({ length: 46 }, (_, i) => ({ x: tx * w, y: ty * h, vx: (Math.random() - 0.5) * w * 0.9, vy: -Math.random() * h * 1.5, c: palette[i % 3], r: Math.random() * 6 }))
        }
        const line = saved ? "Saved!" : goals === shots && goals >= 3 ? "Unstoppable!" : "Goal!"
        text.innerHTML = `<b>${line}</b> ${goals} from ${shots}`
      })
      after(1650, () => { dive = null; busy = false })
      wake()
    }

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake() })
    io.observe(canvas)
    const size = new ResizeObserver(wake)
    size.observe(canvas)
    window.addEventListener("goal-in", arrive)
    button.addEventListener("click", shoot)
    draw()
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); size.disconnect(); timers.forEach(clearTimeout)
      window.removeEventListener("goal-in", arrive); button.removeEventListener("click", shoot)
    }
  }, [])

  return (
    <>
      <div className="wrap">
        <div className="goal">
          <canvas ref={canvasRef} aria-hidden="true" />
          <button ref={shootRef} type="button" className="shoot" hidden aria-label="Take a penalty" />
          <span className="lane" data-ball data-goal data-r="30" data-rm="15" style={{ left: "79%", top: "36%" }} />
        </div>
      </div>
      <div className="goalmouth">
        <div className="play" data-spot><span className="dot" /><p ref={textRef} aria-live="polite" /></div>
      </div>
    </>
  )
}
