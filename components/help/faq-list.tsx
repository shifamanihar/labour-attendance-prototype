"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    q: "How do I mark daily attendance for a site?",
    a: "Open the Attendance module, select the project and date, then mark each worker present, absent or on leave. Submit to lock the day's record.",
  },
  {
    q: "How is payroll calculated from attendance?",
    a: "Payroll uses each worker's daily wage multiplied by present days, with overtime applied at the rate set under Settings → Working Hours.",
  },
  {
    q: "Can I add a new worker mid-project?",
    a: "Yes. Go to Labour Management → Add Labour, fill in the worker's details and assign them to a project. They appear in attendance from the next cycle.",
  },
  {
    q: "How do I assign a supervisor to a project?",
    a: "Open the Projects module, edit the relevant project and choose a supervisor from your system users. Supervisors can then manage that site's attendance.",
  },
  {
    q: "How do I export reports for accounting?",
    a: "Visit the Reports module and use the Export option on any report card to download attendance or payroll data for your records.",
  },
  {
    q: "How do I manage user roles and access?",
    a: "Admins can add, edit or deactivate accounts under the Users module, and assign roles such as HR Manager or Site Supervisor.",
  },
]

export function FaqList() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => {
        const isOpen = open === i
        return (
          <div
            key={faq.q}
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-accent/40"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-medium text-foreground">
                {faq.q}
              </span>
              <ChevronDown
                className={cn(
                  "size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                  isOpen && "rotate-180",
                )}
              />
            </button>
            {isOpen && (
              <div className="border-t border-border px-5 py-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
