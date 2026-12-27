import type { Metadata } from "next"
import Link from "next/link"
import { Shell } from "@/components/site/Shell"

export const metadata: Metadata = {
  title: "Websites, marketing and business automation",
  description: "Website design and development, SEO, Google and Meta ads, and business automation from one freelancer, for clients worldwide.",
  alternates: { canonical: "/services" },
}

const services = [
  {
    title: "Websites",
    text: "A site designed around what you want visitors to do: call, book, buy or ask for a quote. I choose the platform based on who will look after it once it’s live.",
    items: ["Design made for your business", "Mobile layout planned first", "Enquiry forms and WhatsApp", "Next.js, React or WordPress", "Shopify and WooCommerce stores", "Editing you can do yourself", "Hosting, domain and launch", "Fixes and updates after launch"],
  },
  {
    title: "Search",
    text: "People looking for what you sell should find you before they find someone else. I fix the technical problems first, then work on pages for the searches that matter to you.",
    items: ["Technical SEO audit", "Keyword research", "On-page improvements", "Google Business Profile and Maps", "Area and service pages", "Monthly report in plain language"],
  },
  {
    title: "Ads and social",
    text: "Paid campaigns for when you need enquiries sooner than search can bring them. Each one points to a page built for it and is tracked from click to enquiry.",
    items: ["Google Search and Display ads", "Facebook and Instagram ads", "Landing pages for campaigns", "Conversion tracking", "Ad copy and creative testing", "Budget and results reviewed monthly"],
  },
  {
    title: "Business automation",
    text: "The copying, chasing and reminding your team does by hand, handled for you. I connect the tools you already use and add AI where it saves time, with a person approving anything that matters.",
    items: ["Lead capture and instant replies", "CRM setup and syncing", "Bookings and reminders", "Quotes, invoices and payment chasers", "Review requests after a sale", "Email and chat assistants", "Weekly reports to your inbox", "Alerts when something breaks"],
  },
]

const faq = [
  ["I’m in another country. How does this work?", "We meet on a video call at a time inside your working day. After that you get a written update every week, and you can message me whenever something comes up."],
  ["How do you charge?", "A fixed price per project, quoted in your currency. Marketing and automation upkeep can run monthly. You’ll have the full cost in writing before you commit."],
  ["Who owns the website and accounts?", "You do. The domain, hosting, code, ad accounts and automations are set up in your name, so you can leave at any time and take everything with you."],
  ["Can you automate the tools I already use?", "Usually, yes. If a tool has a way to connect, I can work with it. Tell me what you use and I’ll check before quoting."],
  ["Can you improve my current site instead of replacing it?", "Yes. If the site you have is sound, fixing it costs less than starting again, and I’ll say so."],
]

const steps = [
  ["We talk", "You tell me about the business, who you want to reach and what isn’t working now."],
  ["You get a proposal", "Scope, timeline and price in writing. Work starts once you’ve agreed to it."],
  ["I build", "You see the design early and comment as it takes shape, so there are no surprises at the end."],
  ["We launch", "I test it, put it live and show you how to use it. I’m still around after that."],
]

export default function Services() {
  return (
    <Shell>
      <div className="page">
        <div className="wrap">
          <div className="top">
            <h1 className="h1">Get found, get chosen, get your evenings back</h1>
            <p className="lede">Take one service or all four. They’re planned to work together: the site wins the enquiry, marketing brings it in, and automation follows it up.</p>
          </div>
          {services.map((s) => (
            <section className="svc" key={s.title}>
              <div>
                <h2 className="h2">{s.title}</h2>
                <p className="prose soft">{s.text}</p>
              </div>
              <ul className="ticks">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </section>
          ))}
          <section>
            <h2 className="h2">How a project runs</h2>
            <ol className="steps">
              {steps.map(([t, d]) => <li key={t}><h3 className="h3">{t}</h3><p className="soft" style={{ marginTop: "0.5rem" }}>{d}</p></li>)}
            </ol>
          </section>
          <section>
            <h2 className="h2">Questions people ask first</h2>
            <div className="faq" style={{ marginTop: "2rem" }}>
              {faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </section>
          <div className="end">
            <h2 className="h3">Tell me what you need and I’ll tell you what it takes</h2>
            <Link className="btn" href="/contact">Get a quote</Link>
          </div>
        </div>
      </div>
    </Shell>
  )
}
