"use client"
import Link from "next/link"
import { useRef, useState } from "react"

type Call = "yellow" | "red"
const lines: { say: string; is: Call; why: string; short: string }[] = [
  { say: "I’ll register the domain in my name. It’s easier.", is: "red", why: "If you ever part ways, your web address leaves with them. I set it up in your name from day one.", short: "Keep your domain in their name" },
  { say: "Running a bit behind. I’ll send something soon.", is: "yellow", why: "Everyone slips once, so ask for a date. With me, a written update arrives every week and you never have to chase.", short: "Go quiet or miss a date" },
  { say: "I guarantee you’ll be number one on Google.", is: "red", why: "Nobody controls Google’s results. I’ll show you what’s moving, what isn’t and what I’d try next.", short: "Guarantee a Google ranking" },
  { say: "It’ll cost roughly that. Let’s see how it goes.", is: "yellow", why: "Not a crime yet, but get a number before you say yes. I put a fixed price in writing first.", short: "Give a price that’s only a guess" },
  { say: "Just send me your password over chat.", is: "red", why: "Chats get forwarded and phones get lost. Invite people to your accounts instead, so you can remove them later. My months in security at Cloudflare weren’t for nothing.", short: "Ask for passwords over chat" },
  { say: "You’ll see the site when it’s finished.", is: "yellow", why: "By then, changes are slow and expensive. Ask to see work early. I show you the design before I build it.", short: "Hide the work until the end" },
]

export function CardGame() {
  const [n, setN] = useState(0)
  const [call, setCall] = useState<Call | null>(null)
  const [right, setRight] = useState(0)
  const head = useRef<HTMLParagraphElement>(null)
  const line = lines[n]

  const raise = (c: Call) => {
    setCall(c)
    if (c === line.is) setRight((r) => r + 1)
  }
  const go = (to: number) => {
    setN(to); setCall(null)
    if (to === 0) setRight(0)
    requestAnimationFrame(() => head.current?.focus())
  }

  if (!line)
    return (
      <div className="refbook">
        <p className="quote" ref={head} tabIndex={-1} style={{ minHeight: 0 }}>
          {right} out of {lines.length}. {right === lines.length ? "FIFA should call you." : right > 3 ? "Strong game, ref. You’d hire well." : "Now you know what to blow the whistle for."}
        </p>
        <div className="answers">
          {(["yellow", "red"] as const).map((c) => (
            <div key={c}>
              <h4><span className={`mini ${c}`} aria-hidden="true" />{c === "red" ? "Send them off if they" : "Book them if they"}</h4>
              <ul>{lines.filter((l) => l.is === c).map((l) => <li key={l.short}>{l.short}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="soft" style={{ marginBottom: "1.75rem" }}>Remember, two yellows make a red.</p>
        <div className="btns">
          <Link className="btn" href="/contact">Put me to the test</Link>
          <button type="button" className="btn line" onClick={() => go(0)}>Play again</button>
        </div>
      </div>
    )

  return (
    <div className="refbook">
      <p className="count">{n + 1} of {lines.length}</p>
      <p className="quote" ref={head} tabIndex={-1}>“{line.say}”</p>
      <div className="raise">
        {(["yellow", "red"] as const).map((c) => (
          <button key={c} type="button" className={`show${call ? (line.is === c ? " up" : " dim") : ""}`} disabled={!!call} onClick={() => raise(c)}>
            <span className={`card ${c}`} aria-hidden="true" />
            <b>{c === "red" ? "Red card" : "Yellow card"}</b>
            <small>{c === "red" ? "Walk away" : "Give a warning"}</small>
          </button>
        ))}
      </div>
      <div className="verdict" aria-live="polite">
        {call ? (
          <>
            <p><b>{call === line.is ? "Good call, ref." : line.is === "red" ? "Too kind. That’s a red." : "Bit harsh. That’s a yellow."}</b> {line.why}</p>
            <button type="button" className="btn" onClick={() => go(n + 1)}>{n + 1 < lines.length ? "Next one" : "See your score"}</button>
          </>
        ) : <p className="soft">Show a card to see why it matters.</p>}
      </div>
    </div>
  )
}
