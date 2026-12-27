"use client"
import { useEffect, useState } from "react"
import { AnimatePresence } from "framer-motion"
import { WindowProvider } from "@/contexts/WindowContext"
import { BootSequence } from "@/components/win/BootSequence"
import { LockScreen } from "@/components/win/LockScreen"
import { Desktop } from "@/components/win/Desktop"

/** The previous homepage, kept as an extra at /desktop. */
export function DesktopApp() {
  const [phase, setPhase] = useState<"boot" | "lock" | "desktop">("boot")
  const [small, setSmall] = useState<boolean | null>(null)

  useEffect(() => {
    const check = () => setSmall(window.innerWidth < 768)
    check()
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [])

  if (small === null) return <div className="dt" />
  if (small)
    return (
      <div className="dt" style={{ display: "grid", placeContent: "center", gap: 16, padding: 24, textAlign: "center" }}>
        <p style={{ fontSize: 18 }}>The desktop version needs a bigger screen.</p>
        <a href="/" style={{ fontSize: 18 }}>Back to the site</a>
      </div>
    )

  return (
    <WindowProvider>
      <div className="dt" style={{ backgroundImage: "url('/wallpaper.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <AnimatePresence mode="wait">
          {phase === "boot" && <BootSequence key="boot" onDone={() => setPhase("lock")} />}
          {phase === "lock" && <LockScreen key="lock" onUnlock={() => setPhase("desktop")} />}
        </AnimatePresence>
        {phase === "desktop" && <div style={{ position: "absolute", inset: 0, zIndex: 10 }}><Desktop /></div>}
      </div>
    </WindowProvider>
  )
}
