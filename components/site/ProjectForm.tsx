"use client"
import { useState, type FormEvent } from "react"
import { site } from "@/lib/site"

const needs = ["A new website", "A redesign", "An online store", "SEO", "Google or Meta ads", "Business automation", "A mix of these", "Something else"]

export function ProjectForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle")
  const [error, setError] = useState("")

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setState("sending")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error)
      form.reset()
      setState("sent")
    } catch (err) {
      setError(err instanceof Error && err.message && err.message !== "Failed to fetch" ? err.message : "Your message didn’t send.")
      setState("failed")
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="pair">
        <label>Your name<input name="user_name" required maxLength={100} autoComplete="name" /></label>
        <label>Email<input name="user_email" type="email" required maxLength={200} autoComplete="email" /></label>
      </div>
      <label>What do you need?
        <select name="subject" defaultValue={needs[0]}>{needs.map((n) => <option key={n}>{n}</option>)}</select>
      </label>
      <div className="pair">
        <label>Country<input name="country" maxLength={80} autoComplete="country-name" /></label>
        <label>Budget, if you have one<input name="budget" maxLength={80} placeholder="Any currency" /></label>
      </div>
      <label>About the project<textarea name="message" required maxLength={5000} placeholder="What the business does, what you want to improve, and any deadline" /></label>
      <label className="trap" aria-hidden="true">Leave this empty<input name="company_site" tabIndex={-1} autoComplete="off" /></label>
      <div><button className="btn" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button></div>
      <p className={state === "failed" ? "note bad" : "note"} role="status">
        {state === "sent" && "Message sent. I’ll reply to the email address you gave."}
        {state === "failed" && <>{error} You can also <a href={site.whatsapp}>message me on WhatsApp</a> or email {site.email}.</>}
      </p>
    </form>
  )
}
