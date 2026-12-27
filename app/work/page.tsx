import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Shell } from "@/components/site/Shell"
import { featured, others } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Work",
  description: "Websites built by Sarvesh T S for hospitals, salons, builders, interior studios and other businesses.",
  alternates: { canonical: "/work" },
}

const shown = others.filter((p) => p.image)
const listed = others.filter((p) => !p.image)

export default function Work() {
  return (
    <Shell>
      <div className="page">
        <div className="wrap">
          <div className="top">
            <h1 className="h1">Client websites</h1>
            <p className="lede">Six in detail, then the rest. Most of my clients are in healthcare, construction, interiors and local services.</p>
          </div>
          <div className="grid2">
            {featured.map((p, i) => (
              <article key={p.slug}>
                <Link className="shot" href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true">
                  <Image src={`/work/${p.image}`} alt="" width={1375} height={825} sizes="(max-width: 56rem) 92vw, 38rem" priority={i < 2} />
                </Link>
                <div className="cap">
                  <h2 className="h3"><Link href={`/work/${p.slug}`}>{p.name}</Link></h2>
                  <p className="soft">{p.summary}</p>
                </div>
              </article>
            ))}
          </div>
          <section>
            <h2 className="h2">More projects</h2>
            <div className="grid3" style={{ marginTop: "2.5rem" }}>
              {shown.map((p) => (
                <article className="tile" key={p.slug}>
                  <a className="shot" href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                    <Image src={`/work/${p.image}`} alt="" width={769} height={461} sizes="(max-width: 40rem) 92vw, 25rem" />
                  </a>
                  <h3><a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a></h3>
                  <p>{p.summary}</p>
                </article>
              ))}
            </div>
            <ul className="list" style={{ marginTop: "4rem" }}>
              {listed.map((p) => (
                <li key={p.slug}>
                  <b>{p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a> : p.name}</b>
                  <span className="soft">{p.summary}</span>
                  <span className="soft">{p.industry}</span>
                </li>
              ))}
            </ul>
          </section>
          <div className="end">
            <h2 className="h3">Want yours on this page?</h2>
            <Link className="btn" href="/contact">Get a quote</Link>
          </div>
        </div>
      </div>
    </Shell>
  )
}
