import type { ReactNode } from "react"
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { site } from "@/lib/site"
import "./globals.css"

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "100 900",
  variable: "--font",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
})

const title = "Sarvesh T S | Freelance websites, marketing and automation"
const description =
  "Freelance developer for businesses worldwide. I build your website, run the SEO and ads that fill it, and automate the admin that follows."

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Sarvesh T S" },
  description,
  authors: [{ name: site.name, url: site.url }],
  openGraph: { type: "website", locale: "en_US", siteName: site.name, title, description, images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Sarvesh T S, freelance websites, marketing and automation" }] },
  twitter: { card: "summary_large_image", images: ["/images/og.jpg"] },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "48x48" },
      { url: "/favicon.svg?v=2", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png?v=2",
  },
}

export const viewport: Viewport = {
  themeColor: "#12391f",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  )
}
