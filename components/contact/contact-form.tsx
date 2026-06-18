"use client"

import { useState } from "react"
import { Send, CheckCircle2 } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const inputClass =
  "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"

const subjects = [
  "Labour Supply Enquiry",
  "Project Collaboration",
  "Payroll & Compliance",
  "General Question",
]

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
    </div>
  )
}

export function ContactForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Prototype only — no backend.
    setSent(true)
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-success/40 bg-success/5 py-12 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-success/15 text-success">
          <CheckCircle2 className="size-6" />
        </span>
        <div>
          <p className="text-base font-semibold text-foreground">
            Message sent
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Thank you for reaching out. Our team will respond shortly.
          </p>
        </div>
        <button
          onClick={() => setSent(false)}
          className="mt-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Full Name" htmlFor="name">
          <input id="name" placeholder="Your name" className={inputClass} />
        </Field>
        <Field label="Company" htmlFor="company">
          <input id="company" placeholder="Your company" className={inputClass} />
        </Field>
        <Field label="Email" htmlFor="email">
          <input
            id="email"
            type="email"
            placeholder="you@company.com"
            className={inputClass}
          />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <input
            id="phone"
            type="tel"
            placeholder="+91 98765 43210"
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Subject">
        <Select defaultValue={subjects[0]}>
          <SelectTrigger className="h-11 w-full rounded-xl">
            <SelectValue placeholder="Select a subject" />
          </SelectTrigger>
          <SelectContent>
            {subjects.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field label="Message" htmlFor="message">
        <textarea
          id="message"
          rows={5}
          placeholder="How can we help you?"
          className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
        />
      </Field>

      <button
        type="submit"
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90 sm:w-auto"
      >
        <Send className="size-4" />
        Send Message
      </button>
    </form>
  )
}
