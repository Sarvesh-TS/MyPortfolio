import type { ReactNode } from "react"
import Link from "next/link"
import { MatchClock } from "./MatchClock"
import { Nav } from "./Nav"
import { site } from "@/lib/site"

export function Shell({ children, home }: { children: ReactNode; home?: boolean }) {
  return (
    <>
      <div className={home ? "lights on" : "lights"} aria-hidden="true" />
      <header className="head">
        <div className="wrap">
          <Link href="/" className="brand">Sarvesh T S</Link>
          <Nav />
          {home && <MatchClock />}
          <Link href="/contact" className="btn">Get a quote</Link>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="foot">
        <div className="wrap">
          <p>Sarvesh T S, working worldwide from Bangalore, India</p>
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          {/* Full page load on purpose: the desktop has its own stylesheet */}
          <a href="/desktop">Windows desktop version</a>
        </div>
      </footer>
    </>
  )
}
