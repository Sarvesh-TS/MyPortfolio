"use client"
import { useEffect, useRef } from "react"

const SPRITE = "/neko.gif"
const SIZE = 32
const MAX_SPEED = 3.5
const ACCEL = 0.14
const STOP_DIST = 16

type State = "idle"|"alert"|"scratchSelf"|"tired"|"sleeping"|"N"|"NE"|"E"|"SE"|"S"|"SW"|"W"|"NW"

const FRAMES: Record<State, [number,number][]> = {
  idle:       [[-3,-3]],
  alert:      [[-7,-3]],
  scratchSelf:[[-5,0],[-6,0],[-7,0]],
  tired:      [[-3,-2]],
  sleeping:   [[-2,0],[-2,-1]],
  N:  [[-1,-2],[-1,-3]],
  NE: [[0,-2],[0,-3]],
  E:  [[-3,0],[-3,-1]],
  SE: [[-5,-1],[-5,-2]],
  S:  [[-6,-3],[-7,-2]],
  SW: [[-5,-3],[-6,-1]],
  W:  [[-4,-2],[-4,-3]],
  NW: [[-1,0],[-1,-1]],
}

function getDirection(dx: number, dy: number): State {
  const a = (Math.atan2(dy, dx) * 180) / Math.PI
  if (a > -22.5  && a <=  22.5) return "E"
  if (a >  22.5  && a <=  67.5) return "SE"
  if (a >  67.5  && a <= 112.5) return "S"
  if (a > 112.5  && a <= 157.5) return "SW"
  if (a >  157.5 || a <= -157.5) return "W"
  if (a > -157.5 && a <= -112.5) return "NW"
  if (a > -112.5 && a <=  -67.5) return "N"
  return "NE"
}

export function Nekocat() {
  const elRef    = useRef<HTMLDivElement>(null)
  const pos      = useRef({ x: 200, y: 200 })
  const vel      = useRef({ x: 0, y: 0 })
  const mouse    = useRef({ x: 200, y: 200 })
  const state    = useRef<State>("idle")
  const frame    = useRef(0)
  const idleTick = useRef(0)
  const animTick = useRef(0)
  const raf      = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onMove = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener("mousemove", onMove)

    const loop = () => {
      const el = elRef.current
      if (!el) { raf.current = requestAnimationFrame(loop); return }

      const { x: nx, y: ny } = pos.current
      const { x: mx, y: my } = mouse.current
      const dx = mx - nx
      const dy = my - ny
      const dist = Math.hypot(dx, dy)

      animTick.current++

      if (dist < STOP_DIST) {
        // N1: Decelerate naturally using friction
        vel.current.x *= 0.82
        vel.current.y *= 0.82
        pos.current.x += vel.current.x
        pos.current.y += vel.current.y

        idleTick.current++
        if      (idleTick.current < 10)  state.current = "idle"
        else if (idleTick.current < 20)  state.current = "alert"
        else if (idleTick.current < 80)  state.current = "scratchSelf"
        else if (idleTick.current < 100) state.current = "tired"
        else                             state.current = "sleeping"
      } else {
        idleTick.current = 0
        // N1: Proportional speed — accelerates when far, slows when close
        const speed = Math.min(MAX_SPEED, dist * 0.045 + 0.6)
        const targetVx = (dx / dist) * speed
        const targetVy = (dy / dist) * speed
        // Smooth acceleration toward target velocity
        vel.current.x += (targetVx - vel.current.x) * ACCEL
        vel.current.y += (targetVy - vel.current.y) * ACCEL

        pos.current.x += vel.current.x
        pos.current.y += vel.current.y

        // Direction based on actual velocity vector (smoother turns)
        state.current = getDirection(vel.current.x, vel.current.y)
      }

      if (animTick.current % 16 === 0) {
        frame.current = (frame.current + 1) % FRAMES[state.current].length
      }

      const [fx, fy] = FRAMES[state.current][frame.current % FRAMES[state.current].length]
      // N2: Use GPU-composited transform instead of left/top for smooth rendering
      el.style.transform = `translate(${pos.current.x - SIZE / 2}px, ${pos.current.y - SIZE / 2}px)`
      el.style.backgroundPosition = `${fx * SIZE}px ${fy * SIZE}px`

      raf.current = requestAnimationFrame(loop)
    }

    raf.current = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener("mousemove", onMove)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <div
      ref={elRef}
      aria-hidden="true"
      style={{
        position:         "fixed",
        width:            SIZE,
        height:           SIZE,
        backgroundImage:  `url('${SPRITE}')`,
        backgroundRepeat: "no-repeat",
        imageRendering:   "pixelated",
        pointerEvents:    "none",
        zIndex:           9999,
        left:             0,
        top:              0,
        willChange:       "transform",
      }}
    />
  )
}
