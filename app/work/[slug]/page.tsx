import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Shell } from "@/components/site/Shell"
import { featured } from "@/lib/projects"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => featured.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = featured.find((f) => f.slug === slug)
  if (!p) return {}
  return { title: `${p.name} website`, description: p.summary, alternates: { canonical: `/work/${p.slug}` } }
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params
  const i = featured.findIndex((f) => f.slug === slug)
  const p = featured[i]
  if (!p?.study) notFound()
  const next = featured[(i + 1) % featured.length]
  return (
    <Shell>
      <article className="page">
        <div className="wrap">
          <div className="top">
            <h1 className="h1" style={{ maxWidth: "20ch" }}>{p.study.headline}</h1>
            <p className="lede">{p.name}. {p.summary}</p>
            {p.url && <p style={{ marginTop: "2rem" }}><a className="btn line" href={p.url} target="_blank" rel="noopener noreferrer">Visit the live site</a></p>}
          </div>
          <div className="shot">
            <Image src={`/work/${p.image}`} alt={`${p.name} homepage`} width={1375} height={825} priority sizes="(max-width: 80rem) 92vw, 78rem" />
          </div>
          <div className="study">
            <section className="prose">
              <h2 className="h3">The brief</h2>
              <p>{p.study.brief}</p>
            </section>
            <section>
              <h2 className="h3">What’s on the site</h2>
              <ul className="ticks">{p.study.built.map((b) => <li key={b}>{b}</li>)}</ul>
            </section>
            <section className="prose">
              <h2 className="h3">Why it’s built this way</h2>
              <p>{p.study.why}</p>
            </section>
            {p.study.result && (
              <section className="prose">
                <h2 className="h3">The result</h2>
                <p>{p.study.result}</p>
              </section>
            )}
          </div>
          <div className="end">
            <h2 className="h3">Next: <Link href={`/work/${next.slug}`}>{next.name}</Link></h2>
            <Link className="btn" href="/contact">Get a quote</Link>
          </div>
        </div>
      </article>
    </Shell>
  )
}
