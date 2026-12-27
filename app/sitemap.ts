import type { MetadataRoute } from "next"
import { featured } from "@/lib/projects"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/services", "/about", "/contact", ...featured.map((p) => `/work/${p.slug}`)].map((path) => ({ url: site.url + path }))
}
