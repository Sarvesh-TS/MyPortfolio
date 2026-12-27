import type { Metadata } from "next"
import Link from "next/link"
import { Shell } from "@/components/site/Shell"

export const metadata: Metadata = {
  title: "About",
  description: "Sarvesh T S is a full-time freelancer building websites, marketing and automation for businesses worldwide, with a background in cybersecurity.",
  alternates: { canonical: "/about" },
}

const history = [
  ["2023 to now", "Freelance web developer and marketer", "Full time since 2026. Websites, SEO, ads and automation."],
  ["Feb to Aug 2026", "Security intern, Cloudflare", "Worked with the compliance team on the Korean ISMS audit and built a dashboard that tracks security news and regulatory changes."],
  ["Aug 2025 to Feb 2026", "Cybersecurity intern, Blaasys", "Built security features for internal systems, and ran vulnerability scans and audits."],
  ["May to Jul 2025", "Cybersecurity intern, Adiroha Solutions", "Tested web applications for weaknesses and wrote up the findings."],
  ["2022 to 2026", "B.Tech in Computer Science (Cybersecurity), Jain University", "Led cybersecurity for the Google Developer Student Club and tech for the Salus Club."],
]

export default function About() {
  return (
    <Shell>
      <div className="page">
        <div className="wrap">
          <div className="top bio">
              <h1 className="h1">Developer, marketer, footballer</h1>
              <div className="prose">
                <p>I’m Sarvesh. I build websites for businesses, help them get found and automate the work that follows. I’m based in Bangalore, freelance full time and take on clients worldwide.</p>
                <p>I started taking on client sites in 2023, while studying cybersecurity. Along the way I added search and paid ads, because a new site only helps if people see it. Automation came next, because more enquiries only help if someone follows them up.</p>
                <p>The security training still shows. I keep software up to date, lock down forms and logins, and test for the common weaknesses before launch.</p>
                <p>When I’m not working, I play football. That explains the homepage.</p>
              </div>
          </div>
          <section>
            <h2 className="h2">Where I’ve worked</h2>
            <ul className="time">
              {history.map(([when, what, detail]) => (
                <li key={what}><span className="soft">{when}</span><div className="prose"><h3 className="h3">{what}</h3><p className="soft" style={{ marginTop: "0.375rem" }}>{detail}</p></div></li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="h2">Certificates and awards</h2>
            <ul className="ticks" style={{ marginTop: "2rem" }}>
              <li>Certified Network Defender, EC-Council</li>
              <li>Google Cybersecurity Certificate</li>
              <li>Grand finalist, Smart India Hackathon 2024, IIT Jammu</li>
            </ul>
          </section>
          <div className="end">
            <h2 className="h3">Think we’d work well together?</h2>
            <Link className="btn" href="/contact">Get a quote</Link>
          </div>
        </div>
      </div>
    </Shell>
  )
}
