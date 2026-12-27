import type { Metadata } from "next"
import { DesktopApp } from "@/components/win/DesktopApp"
import "../desktop.css"

export const metadata: Metadata = { title: "Desktop", robots: { index: false } }

export default function DesktopPage() {
  return <DesktopApp />
}
