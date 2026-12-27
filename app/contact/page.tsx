import type { Metadata } from "next"
import { Shell } from "@/components/site/Shell"
import { ProjectForm } from "@/components/site/ProjectForm"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get a quote for a website, marketing or business automation. Send a message, or reach me on WhatsApp, phone or email.",
  alternates: { canonical: "/contact" },
}

export default function Contact() {
  return (
    <Shell>
      <div className="page">
        <div className="wrap">
          <div className="top">
            <h1 className="h1">Get a quote</h1>
            <p className="lede">A few lines is enough. I’ll reply with questions, or suggest a time to talk that suits your time zone.</p>
          </div>
          <div className="talk">
            <ProjectForm />
            <dl className="direct">
              <dt>WhatsApp</dt><dd><a href={site.whatsapp} target="_blank" rel="noopener noreferrer">Send a message</a></dd>
              <dt>Phone</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd>
              <dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
              <dt>Based in</dt><dd>Bangalore, India (UTC+5:30)</dd>
            </dl>
          </div>
        </div>
      </div>
    </Shell>
  )
}
