import { Resend } from "resend"
import { NextResponse } from "next/server"
import { z } from "zod"

const line = (max: number) => z.string().trim().min(1).max(max).transform((s) => s.replace(/[\r\n]+/g, " "))
const schema = z.object({
  user_name: line(100),
  user_email: z.string().trim().email().max(200),
  subject: line(150),
  message: z.string().trim().min(1).max(5000),
  country: z.string().trim().max(80).transform((s) => s.replace(/[\r\n]+/g, " ")).optional(),
  budget: z.string().trim().max(80).transform((s) => s.replace(/[\r\n]+/g, " ")).optional(),
  company_site: z.string().optional(), // hidden field: only bots fill it in
})

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

// Per server instance, so it slows down floods rather than stopping them all.
const WINDOW = 10 * 60 * 1000
const LIMIT = 5
const seen = new Map<string, number[]>()
const tooMany = (ip: string) => {
  const now = Date.now()
  if (seen.size > 5000) seen.clear()
  const recent = (seen.get(ip) ?? []).filter((t) => now - t < WINDOW)
  recent.push(now)
  seen.set(ip, recent)
  return recent.length > LIMIT
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function POST(req: Request) {
  // Only this site's own form may post here.
  const origin = req.headers.get("origin")
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== req.headers.get("host"))) return fail("Not allowed.", 403)
  if (!req.headers.get("content-type")?.startsWith("application/json")) return fail("Not allowed.", 415)

  const body = await req.text()
  if (body.length > 20_000) return fail("That message is too long.", 413)
  let json: unknown = null
  try { json = JSON.parse(body) } catch {}
  const parsed = schema.safeParse(json)
  if (!parsed.success) return fail("Check your name, email and message, then try again.", 400)
  const { user_name, user_email, subject, message, country, budget, company_site } = parsed.data
  if (company_site) return NextResponse.json({ success: true })

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown"
  if (tooMany(ip)) return fail("Too many messages in a short time. Try again in ten minutes.", 429)

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set")
    return fail("Your message didn’t send.", 503)
  }
  const extra = [country && `Country: ${country}`, budget && `Budget: ${budget}`].filter((l): l is string => !!l)
  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: ["sarveshts2k4@gmail.com"],
      replyTo: user_email,
      subject: `[Portfolio] ${subject}, from ${user_name}`,
      text: `${user_name} <${user_email}>\n${[`Needs: ${subject}`, ...extra].join("\n")}\n\n${message}`,
      html: `<div style="font-family:sans-serif;max-width:600px;line-height:1.6;color:#0b2a1c">
        <p><strong>${escape(user_name)}</strong><br>${escape(user_email)}<br>${[`Needs: ${subject}`, ...extra].map(escape).join("<br>")}</p>
        <p style="white-space:pre-wrap;border-top:2px solid #a9c3b0;padding-top:16px">${escape(message)}</p>
        <p style="color:#46604f">Reply to this email to answer them directly.</p>
      </div>`,
    })
    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("Contact form:", err)
    return fail("Your message didn’t send.", 502)
  }
}
