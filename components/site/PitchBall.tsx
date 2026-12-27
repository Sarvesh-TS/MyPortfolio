"use client"
import { useEffect, useRef } from "react"
import type { Shot } from "./GoalNet"

/**
 * The football that rolls down the homepage.
 *
 * Any element with [data-ball] inside .pitch is a waypoint. The ball reaches a
 * waypoint when it scrolls to the middle of the screen, and moves smoothly
 * between them. data-r is the ball radius in px, data-rm the radius on phones.
 */

const CANVAS = 640 // css px; matches .ball in globals.css
const BASE_R = 200 // ball radius inside that canvas

const FLIGHT = 520 // ms; same as GoalNet

interface Stop { key: number; x: number; y: number; r: number; row?: Element }

const smooth = (t: number) => t * t * (3 - 2 * t)
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

export function PitchBall() {
  const ball = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const shade = useRef<HTMLDivElement>(null)
  const sheets = useRef<HTMLDivElement>(null)
  const bits = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const el = ball.current!
    const pitch = el.parentElement!
    const button = pitch.querySelector<HTMLButtonElement>("[data-kick]")
    const counter = pitch.querySelector<HTMLElement>("[data-touches]")
    let dead = false
    let cleanup = () => {}

    const start = async () => {
      const THREE = await import("three")
      if (dead) return

      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({ canvas: canvas.current!, alpha: true, antialias: true })
      } catch {
        return // no WebGL: the still image of the ball stays in place
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(CANVAS, CANVAS, false)

      const loader = new THREE.TextureLoader()
      const load = (src: string) => loader.loadAsync(src)
      let color, bump
      try {
        ;[color, bump] = await Promise.all([load("/ball/color.webp"), load("/ball/bump.webp")])
      } catch {
        renderer.dispose()
        return
      }
      if (dead) return renderer.dispose()
      color.colorSpace = THREE.SRGBColorSpace
      color.anisotropy = 8

      const scene = new THREE.Scene()
      const half = CANVAS / 2 / BASE_R
      const camera = new THREE.OrthographicCamera(-half, half, half, -half, 0.1, 10)
      camera.position.z = 5
      const geometry = new THREE.SphereGeometry(1, 96, 64)
      const material = new THREE.MeshStandardMaterial({ map: color, bumpMap: bump, bumpScale: 2.2, roughness: 0.42 })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.rotation.set(0.35, 0.5, 0.1)
      scene.add(mesh, new THREE.HemisphereLight(0xffffff, 0x5d8a6d, 1.5))
      const sun = new THREE.DirectionalLight(0xffffff, 2.6)
      sun.position.set(-2.2, 3, 3.4)
      scene.add(sun)

      let stops: Stop[] = []

      /**
       * Pressed grass behind the ball. The path is walked in small steps and a
       * thin slice of the track photo is laid along each one. Canvases are
       * 1024px tall, and only those near the screen exist.
       */
      const track = (() => {
        const SHEET = 1024, STEP = 8, LAP = 9.5
        type Slab = { x: number; y: number; a: number; w: number; u: number }
        const photo = new Image()
        photo.src = "/ball/track.webp"
        photo.onload = () => { live.forEach((s) => (s.done = 0)); wake() }
        let slabs: Slab[] = [], reach = 0, width = 0
        const live = new Map<number, { c: HTMLCanvasElement; g: CanvasRenderingContext2D; done: number }>()
        const clear = () => { live.forEach((s) => s.c.remove()); live.clear() }
        const layout = () => {
          clear()
          slabs = []
          width = pitch.clientWidth
          const end = stops[stops.length - 1].key
          let a = at(0), carry = 0, u = 0
          for (let s = 2; s <= end; s += 2) {
            const b = at(s)
            const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy)
            for (carry += d; carry >= STEP; carry -= STEP) {
              u += STEP
              slabs.push({ x: b.x, y: b.y - pitchTop, a: Math.atan2(dy, dx), w: Math.max(26, b.r * 0.95), u })
            }
            a = b
          }
          reach = 0
        }
        const draw = (y: number, scroll: number) => {
          while (reach < slabs.length && slabs[reach].y < y) reach++
          if (!photo.naturalWidth) return
          const lastSheet = Math.floor((slabs[slabs.length - 1]?.y ?? 0) / SHEET)
          const from = Math.floor((scroll - pitchTop - 500) / SHEET)
          const to = Math.min(lastSheet, Math.floor((scroll - pitchTop + window.innerHeight + 500) / SHEET))
          live.forEach((s, n) => { if (n < from || n > to) { s.c.remove(); live.delete(n) } })
          const dpr = Math.min(window.devicePixelRatio, 1.5)
          for (let n = Math.max(0, from); n <= to; n++) {
            let s = live.get(n)
            if (!s) {
              const c = document.createElement("canvas")
              c.className = "track"; c.width = width * dpr; c.height = SHEET * dpr
              c.style.top = `${n * SHEET}px`; c.style.height = `${SHEET}px`
              const g = c.getContext("2d")!
              s = { c, g, done: 0 }
              live.set(n, s); sheets.current?.append(c)
            }
            if (s.done >= reach) continue
            const { g } = s, top = n * SHEET
            for (let i = s.done; i < reach; i++) {
              const p = slabs[i]
              if (p.y < top - 80 || p.y > top + SHEET + 80) continue
              const fade = Math.min(1, i / 24) // starts softly at the centre spot
              g.setTransform(dpr * Math.cos(p.a), dpr * Math.sin(p.a), -dpr * Math.sin(p.a), dpr * Math.cos(p.a), p.x * dpr, (p.y - top) * dpr)
              g.globalAlpha = fade
              const sx = (p.u * 1.7) % (photo.naturalWidth - 20)
              g.drawImage(photo, sx, 0, LAP * 1.7, photo.naturalHeight, -STEP / 2, -p.w / 2, LAP, p.w)
            }
            s.done = reach
          }
        }
        return { layout, draw, clear }
      })()

      // Blades thrown up when the ball is moving fast.
      const clods = (() => {
        const c = bits.current!, g = c.getContext("2d")!
        let list: { x: number; y: number; vx: number; vy: number; r: number; w: number; life: number; c: string }[] = []
        let dirty = false
        return {
          kick(x: number, y: number, r: number, dx: number, dy: number, many: number) {
            for (let i = 0; i < many && list.length < 90; i++) {
              const side = Math.random() - 0.5
              list.push({ x: x + side * r * 0.9, y: y + (Math.random() - 0.3) * r * 0.5, vx: dx * -2 + side * 190, vy: dy * -2 - 40 - Math.random() * 130, r: Math.random() * 6, w: 4 + Math.random() * 6, life: 1, c: ["#4f8a3c", "#2f6a2c", "#7aa84f", "#5d4a2c"][Math.floor(Math.random() * 3.35)] })
            }
          },
          draw(dt: number) {
            if (!list.length && !dirty) return
            if (c.width !== window.innerWidth || c.height !== window.innerHeight) { c.width = window.innerWidth; c.height = window.innerHeight }
            g.clearRect(0, 0, c.width, c.height)
            list = list.filter((b) => (b.life -= dt * 1.7) > 0)
            for (const b of list) {
              b.vy += 420 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += dt * 8
              g.save(); g.translate(b.x, b.y); g.rotate(b.r); g.globalAlpha = Math.min(1, b.life * 2); g.fillStyle = b.c
              g.beginPath(); g.ellipse(0, 0, b.w, 1.3, 0, 0, 7); g.fill(); g.restore()
            }
            dirty = list.length > 0
          },
          get busy() { return list.length > 0 || dirty },
        }
      })()
      let pitchTop = 0

      const at = (s: number) => {
        if (s <= stops[0].key) return stops[0]
        for (let i = 1; i < stops.length; i++) {
          const a = stops[i - 1], b = stops[i]
          if (s > b.key) continue
          const t = (s - a.key) / (b.key - a.key || 1)
          const e = smooth(t)
          // Interpolate the on-screen height, then convert back to page space.
          const screenY = (a.y - a.key) * (1 - t) + (b.y - b.key) * t
          return { key: s, x: a.x + (b.x - a.x) * e, y: screenY + s, r: a.r + (b.r - a.r) * e }
        }
        return stops[stops.length - 1]
      }

      const measure = () => {
        const vh = window.innerHeight
        const phone = window.innerWidth < 896
        const max = document.documentElement.scrollHeight - vh
        pitchTop = pitch.getBoundingClientRect().top + window.scrollY
        const marks = Array.from(pitch.querySelectorAll<HTMLElement>("[data-ball]"))
        let last = -1
        stops = marks.map((m, i) => {
          const b = m.getBoundingClientRect()
          const y = b.top + b.height / 2 + window.scrollY
          const fixed = phone ? m.dataset.rm : m.dataset.r
          let key = i === 0 ? 0 : y - vh * 0.5
          if (i === marks.length - 1) key = Math.min(key, max - 8)
          key = Math.max(key, last + 1)
          last = key
          return { key, x: b.left + b.width / 2, y, r: fixed ? Number(fixed) : b.width * 0.44, row: m.closest(".row") ?? undefined }
        })
        track.layout()
        wake()
      }

      // Scroll follows with a little weight; kicks use simple gravity.
      let pos = window.scrollY
      let prev: Stop | null = null
      let height = 0, climb = 0, touches = 0, best = 0, scored = false
      let shot: (Shot & { at: number }) | null = null
      let leg = 0
      const goalBox = pitch.querySelector<HTMLElement>(".goal")
      const spot = pitch.querySelector<HTMLElement>("[data-spot] .dot")
      const spin = new THREE.Vector3()
      const axis = new THREE.Vector3()
      let raf = 0, then = 0, waiting = false

      const frame = (now: number) => {
        const dt = clamp((now - then) / 1000, 0.001, 0.04)
        then = now
        const scroll = window.scrollY
        pos += (scroll - pos) * (1 - Math.exp(-dt * 11))
        if (Math.abs(scroll - pos) < 0.2) pos = scroll
        let p = at(pos)
        let onGrass = true
        if (shot && goalBox && spot) {
          // Penalty: from the spot to the target, then rest or rebound.
          const t = now - shot.at
          const g = goalBox.getBoundingClientRect(), d = spot.getBoundingClientRect()
          const phone = window.innerWidth < 896
          const from = { x: d.left + d.width / 2, y: d.top + d.height / 2 + scroll, r: phone ? 26 : 46 }
          const to = { x: g.left + g.width * shot.x, y: g.top + g.height * shot.y + scroll, r: phone ? 13 : 26 }
          const k = clamp(t / FLIGHT, 0, 1)
          p = { key: p.key, x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k - Math.sin(k * Math.PI) * g.height * 0.14, r: from.r + (to.r - from.r) * k }
          const rest = t - FLIGHT
          if (rest > 0) {
            const q = clamp(rest / 900, 0, 1)
            if (shot.saved) { p.x += (shot.x < 0.5 ? -1 : 1) * g.width * 0.16 * q; p.y = to.y - Math.sin(q * 2.2) * g.height * 0.3 + q * q * g.height * 0.9; p.r = to.r + q * 8 }
            else { const floor = g.top + g.height * 0.84 + scroll; p.y = Math.min(floor, to.y + q * q * g.height * 1.2) }
          }
          onGrass = false
          prev = null
          mesh.rotateOnWorldAxis(axis.set(-1, (shot.x - 0.5) * 2, 0.2).normalize(), dt * (rest > 0 ? 5 : 17))
          if (t > 1650) { shot = null; waiting = true }
        } else if (waiting && spot && pos >= stops[stops.length - 1].key - window.innerHeight) {
          const d = spot.getBoundingClientRect()
          p = { key: p.key, x: d.left + d.width / 2, y: d.top + d.height / 2 + scroll, r: window.innerWidth < 896 ? 26 : 46 }
          prev = null
        } else if (waiting) { waiting = false; prev = null }

        if (prev) {
          const dx = p.x - prev.x, dy = p.y - prev.y
          const dist = Math.hypot(dx, dy)
          if (dist > 0.01) mesh.rotateOnWorldAxis(axis.set(dy, dx, 0).normalize(), Math.min(dist / p.r, 1.2))
          if (dist > 14 && height < 0.05 && Math.random() < 0.55) clods.kick(p.x, p.y - scroll, p.r, dx, dy, 2)
        }
        prev = { ...p }

        if (height > 0 || climb > 0) {
          climb -= 5.2 * dt
          height += climb * dt
          if (height <= 0) {
            height = 0
            if (climb < -1.2) clods.kick(p.x, p.y - scroll, p.r, 0, 0, 16)
            if (touches) {
              best = Math.max(best, touches)
              if (counter) counter.textContent = `Dropped it. Best: ${best} ${best === 1 ? "touch" : "touches"}`
              touches = 0
            }
            climb = climb < -0.7 ? -climb * 0.42 : 0
          }
        }
        const turning = spin.length()
        if (turning > 0.02) {
          mesh.rotateOnWorldAxis(axis.copy(spin).normalize(), turning * dt)
          spin.multiplyScalar(Math.exp(-dt * 1.1))
        }

        const scale = (p.r / BASE_R) * (1 + height * 0.3)
        const y = p.y - scroll
        el.style.transform = `translate3d(${p.x}px, ${y - height * p.r * 0.5}px, 0) scale(${scale})`
        el.style.visibility = "visible"
        if (shade.current) {
          shade.current.style.transform = `translate(${height * 14}%, ${height * 42}%) scale(${1 - height * 0.2})`
          shade.current.style.opacity = String(1 - height * 0.55)
        }
        if (onGrass && !waiting) track.draw(p.y - pitchTop, scroll)
        clods.draw(dt)

        const goal = stops[stops.length - 1].key
        if (!scored && pos >= goal - 2) {
          scored = true
          window.dispatchEvent(new Event("goal-in"))
        } else if (scored && pos < goal - window.innerHeight) scored = false
        // Nudge a project as the ball rolls up to it.
        let reached = 0
        while (reached < stops.length - 1 && pos >= stops[reached + 1].key) reached++
        if (reached !== leg) {
          const row = reached > leg ? stops[reached].row : undefined
          if (row && row !== stops[leg].row) { row.classList.add("bump"); setTimeout(() => row.classList.remove("bump"), 110) }
          leg = reached
        }

        if (y > -p.r * 2 && y < window.innerHeight + p.r * 2) renderer.render(scene, camera)
        const busy = clods.busy || !!shot || pos !== scroll || height > 0 || climb > 0 || turning > 0.02
        raf = busy ? requestAnimationFrame(frame) : 0
      }
      const wake = () => {
        if (raf) return
        then = performance.now()
        raf = requestAnimationFrame(frame)
      }

      const kick = () => {
        touches = height > 0.02 ? touches + 1 : 1
        climb = 2.1
        height = Math.max(height, 0.001)
        spin.set(-5 - Math.random() * 5, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 4)
        if (counter) counter.textContent = touches === 1 ? "1 touch. Keep it up!" : `${touches} touches`
        wake()
      }

      const penalty = (e: Event) => {
        const d = spot?.getBoundingClientRect()
        if (d) clods.kick(d.left, d.top + 20, 40, 0, 20, 14)
        shot = { ...(e as CustomEvent<Shot>).detail, at: performance.now() }; wake() }
      // Drop the ball onto the centre spot when the page opens at the top.
      if (window.scrollY < 40) { height = 2.6; climb = -0.1; spin.set(-7, 3, 1) }
      const watch = new ResizeObserver(measure)
      watch.observe(pitch)
      window.addEventListener("resize", measure)
      window.addEventListener("shot", penalty)
      window.addEventListener("scroll", wake, { passive: true })
      button?.addEventListener("click", kick)
      measure()
      pitch.classList.add("live")
      if (counter) counter.textContent = "Tap the ball to keep it up"

      cleanup = () => {
        cancelAnimationFrame(raf)
        track.clear()
        watch.disconnect()
        window.removeEventListener("resize", measure)
        window.removeEventListener("shot", penalty)
        window.removeEventListener("scroll", wake)
        button?.removeEventListener("click", kick)
        pitch.classList.remove("live")
        geometry.dispose(); material.dispose(); color.dispose(); bump.dispose(); renderer.dispose()
      }
    }

    // Let the page paint first; the 3D code loads afterwards.
    const id = window.setTimeout(start, 200)
    return () => { dead = true; clearTimeout(id); cleanup() }
  }, [])

  return (
    <>
      <div ref={sheets} className="sheets" aria-hidden="true" />
      <div ref={ball} className="ball" aria-hidden="true">
        <div ref={shade} className="shade" />
        <canvas ref={canvas} width={CANVAS} height={CANVAS} />
      </div>
      <canvas ref={bits} className="clods" aria-hidden="true" />
    </>
  )
}
