import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Shell } from "@/components/site/Shell"
import { PitchBall } from "@/components/site/PitchBall"
import { GoalNet } from "@/components/site/GoalNet"
import { Boards } from "@/components/site/Boards"
import { Playbook } from "@/components/site/Playbook"
import { CardGame } from "@/components/site/CardGame"
import { LocalTimes } from "@/components/site/LocalTimes"
import { featured, projects } from "@/lib/projects"
import { site } from "@/lib/site"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const person = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressRegion: "Karnataka", addressCountry: "IN" },
  description: "Freelance website design and development, SEO, paid ads and business automation for clients worldwide.",
  areaServed: "Worldwide",
  sameAs: [site.linkedin, site.github],
}

export default function Home() {
  return (
    <Shell home>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <div className="pitch">
        <PitchBall />

        <section className="hero">
          <div className="wrap">
            <div>
              <h1 className="h1">I help businesses win more customers</h1>
              <p className="lede">
                I’m Sarvesh, a full-time freelancer working with businesses worldwide. I build your website, run the
                marketing that fills it, and automate the admin that follows.
              </p>
              <div className="btns">
                <Link className="btn" href="/contact">Get a quote</Link>
                <Link className="btn line" href="/work">See the work</Link>
              </div>
            </div>
            <div className="spot" data-ball>
              <div className="half" />
              <div className="circle" />
              <Image className="poster" src="/ball/poster.webp" alt="" width={800} height={800} priority unoptimized />
              <button type="button" className="kick" data-kick aria-label="Kick the ball" />
              <p className="touches" data-touches aria-live="polite" />
            </div>
          </div>
        </section>

        <Boards />

        <section className="work">
          <div className="wrap">
            <div className="intro">
              <h2 className="h2">Sites I’ve built for businesses like yours</h2>
              <p className="lede">Hospitals, salons, builders and interior studios. Each one is made to turn a visit into an enquiry.</p>
            </div>
            <div className="rows">
              {featured.map((p) => (
                  <article className="row" key={p.slug}>
                    <Link className="shot" href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true">
                      <Image src={`/work/${p.image}`} alt="" width={1375} height={825} sizes="(max-width: 56rem) 92vw, 55rem" />
                    </Link>
                    <div className="cap">
                      <h3 className="h3"><Link href={`/work/${p.slug}`}>{p.name}</Link></h3>
                      <p className="soft">{p.summary}</p>
                    </div>
                    <span className="lane" data-ball data-r="74" data-rm="26" style={{ top: "12%" }} />
                    <span className="lane" data-ball data-r="74" data-rm="26" style={{ top: "88%" }} />
                  </article>
              ))}
            </div>
            <p className="more"><Link className="btn line" href="/work">See all {projects.length} projects</Link></p>
          </div>
        </section>

        <section className="offer">
          <div className="wrap">
            <h2 className="h2">Three positions, one player</h2>
            <div className="jobs">
              <article>
                <h3 className="h3">Websites</h3>
                <ul className="ticks">
                  <li>Business sites, landing pages and online stores</li>
                  <li>Built around one job: calls, bookings or sales</li>
                  <li>Fast on phones and easy for you to update</li>
                </ul>
              </article>
              <article>
                <h3 className="h3">Marketing</h3>
                <ul className="ticks">
                  <li>SEO that brings in people already searching for you</li>
                  <li>Google Ads and Meta Ads campaigns</li>
                  <li>Tracking, so you know which enquiries came from where</li>
                </ul>
              </article>
              <article>
                <h3 className="h3">Business automation</h3>
                <ul className="ticks">
                  <li>Instant replies and follow-ups for every lead</li>
                  <li>Bookings, reminders, invoices and review requests</li>
                  <li>Your form, CRM, calendar and inbox talking to each other</li>
                </ul>
              </article>
            </div>
            <p style={{ marginTop: "2.5rem" }}><Link className="btn line" href="/services">What each service includes</Link></p>
            <span className="lane" data-ball data-r="96" data-rm="28" style={{ top: "20%" }} />
            <span className="lane" data-ball data-r="96" data-rm="28" style={{ top: "80%" }} />
          </div>
        </section>

        <section className="plays">
          <div className="wrap">
            <h2 className="h2">Set plays for your business</h2>
            <p className="lede">Automation is a passing move. Set it up once and it runs the same way every time. Pick one to watch.</p>
            <Playbook />
          </div>
        </section>

        <section className="away">
          <div className="wrap">
            <h2 className="h2">Good away from home</h2>
            <p className="lede" style={{ marginTop: "1rem" }}>I work from Bangalore with clients in other countries in mind. We’ll find a time that falls inside your working day.</p>
            <LocalTimes />
            <div className="terms">
              <div><h3>A fixed price in your currency</h3><p className="soft">Agreed in writing before work starts. No hourly meter running.</p></div>
              <div><h3>A written update every week</h3><p className="soft">What’s done, what’s next and what I need from you.</p></div>
              <div><h3>Everything belongs to you</h3><p className="soft">Domain, hosting, code, ad accounts and data, all in your name.</p></div>
              <div><h3>One person to talk to</h3><p className="soft">I quote it, build it and answer your messages.</p></div>
            </div>
            <span className="lane" data-ball data-r="84" data-rm="26" style={{ top: "18%" }} />
            <span className="lane" data-ball data-r="70" data-rm="26" style={{ top: "82%" }} />
          </div>
        </section>

        <section className="cards">
          <div className="wrap">
            <h2 className="h2">You’re the referee</h2>
            <p className="lede">Hiring a freelancer you’ve never met is a risk. Here are six things you might hear from one. Is it a yellow or a red?</p>
            <CardGame />
            <span className="lane" data-ball data-r="58" data-rm="24" style={{ top: "10%" }} />
            <span className="lane" data-ball data-r="58" data-rm="24" style={{ top: "90%" }} />
          </div>
        </section>

        <section className="who">
          <div className="wrap">
            <div>
              <h2 className="h2">Trained to spot weak defences</h2>
              <div className="prose">
                <p>
                  Before going full time, I spent six months as a security intern at Cloudflare and studied cybersecurity
                  at university. So your site, forms and automations are built by someone who has been taught how they
                  get broken.
                </p>
                <p>I’ve been building sites for clients since 2023. Off the clock, I play football. You may have noticed.</p>
              </div>
              <Link className="btn line" href="/about">More about me</Link>
            </div>
            <span className="lane" data-ball data-r="64" data-rm="24" style={{ top: "80%" }} />
          </div>
        </section>

        <section className="final">
          <GoalNet />
          <div className="wrap">
            <div>
              <h2 className="h2">Now let’s get you on the scoresheet</h2>
              <p className="lede">Tell me what you want more of: calls, bookings or sales. You’ll get a plan and a fixed price before anything starts.</p>
              <div className="btns">
                <Link className="btn" href="/contact">Get a quote</Link>
                <a className="btn line" href={site.whatsapp} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Shell>
  )
}
