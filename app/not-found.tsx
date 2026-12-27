import Link from "next/link"
import { Shell } from "@/components/site/Shell"

export default function NotFound() {
  return (
    <Shell>
      <div className="page"><div className="wrap"><div className="top">
        <h1 className="h1">Offside</h1>
        <p className="lede">There’s no page at this address. It may have moved when the site was rebuilt.</p>
        <p className="btns" style={{ marginTop: "2rem" }}><Link className="btn" href="/">Go to the homepage</Link><Link className="btn line" href="/work">See the work</Link></p>
      </div></div></div>
    </Shell>
  )
}
