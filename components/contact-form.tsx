"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    setErrorMessage("")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_name: formData.name,
          user_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      })

      const data = await res.json()

      if (res.ok && data.success) {
        setStatus("success")
        setFormData({ name: "", email: "", subject: "", message: "" })
      } else {
        setStatus("error")
        setErrorMessage(data.error || "Failed to send message. Please try again or email directly.")
      }
    } catch {
      setStatus("error")
      setErrorMessage("Network error. Please check your connection or email directly.")
    }
  }

  return (
    <Card className="bg-slate-800/90 border-slate-700 card-hover hover-lift gradient-card backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="heading-sm text-white">Send a Message</CardTitle>
        <p className="body-sm text-slate-400">
          Fill out the form below and I'll get back to you within 24 hours.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {status === "success" && (
            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm">Message Sent Successfully!</p>
                <p className="text-xs text-emerald-400/80 mt-0.5">Thank you for reaching out. I'll get back to you shortly.</p>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className="p-4 rounded-xl bg-red-950/60 border border-red-500/40 text-red-300 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm">Failed to send</p>
                <p className="text-xs text-red-400/80 mt-0.5">{errorMessage}</p>
              </div>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-300 font-medium">
                Full Name *
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Your full name"
                className="bg-slate-700/80 border-slate-600 text-white placeholder:text-slate-400 focus:border-amber-400 focus:ring-amber-400"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-300 font-medium">
                Email Address *
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="your.email@example.com"
                className="bg-slate-700/80 border-slate-600 text-white placeholder:text-slate-400 focus:border-amber-400 focus:ring-amber-400"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="subject" className="text-slate-300 font-medium">
              Subject *
            </Label>
            <Input
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
              placeholder="What's this about?"
              className="bg-slate-700/80 border-slate-600 text-white placeholder:text-slate-400 focus:border-amber-400 focus:ring-amber-400"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message" className="text-slate-300 font-medium">
              Message *
            </Label>
            <Textarea
              id="message"
              name="message"
              rows={6}
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Tell me about your project, requirements, or inquiry..."
              className="bg-slate-700/80 border-slate-600 text-white placeholder:text-slate-400 focus:border-amber-400 focus:ring-amber-400"
              required
            />
          </div>
          <Button
            className="w-full btn-primary btn-hover font-medium flex items-center justify-center gap-2"
            type="submit"
            disabled={status === "loading"}
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending Message...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send Message
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
