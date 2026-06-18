import Link from "next/link"
import {
  Search,
  BookOpen,
  MessageCircle,
  Ticket,
  Phone,
  Mail,
  FileText,
  PlayCircle,
  LifeBuoy,
  ArrowRight,
  type LucideIcon,
} from "lucide-react"
import { DashboardShell } from "@/components/dashboard/shell"
import { Card } from "@/components/ui/card"
import { FaqList } from "@/components/help/faq-list"

const channels: {
  icon: LucideIcon
  title: string
  desc: string
  action: string
}[] = [
  {
    icon: BookOpen,
    title: "Documentation",
    desc: "Step-by-step guides for every module.",
    action: "Browse docs",
  },
  {
    icon: MessageCircle,
    title: "Contact Support",
    desc: "Chat with our team Mon–Sat, 9–7.",
    action: "Start a chat",
  },
  {
    icon: Ticket,
    title: "Raise a Ticket",
    desc: "Report an issue and track its status.",
    action: "New ticket",
  },
]

const docs: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: FileText,
    title: "Getting Started Guide",
    desc: "Set up sites, workers and your first attendance cycle.",
  },
  {
    icon: PlayCircle,
    title: "Attendance Walkthrough",
    desc: "A short video on marking and reviewing attendance.",
  },
  {
    icon: FileText,
    title: "Payroll Handbook",
    desc: "Configure wages, overtime and generate payslips.",
  },
  {
    icon: FileText,
    title: "User & Roles Guide",
    desc: "Manage accounts, permissions and supervisors.",
  },
]

export default function HelpPage() {
  return (
    <DashboardShell
      title="Help & Support"
      subtitle="Find answers and get assistance"
    >
      {/* Hero search */}
      <Card className="gap-0 rounded-2xl border-border bg-primary p-6 shadow-sm sm:p-8">
        <div className="mx-auto max-w-xl text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary-foreground/15 text-primary-foreground">
            <LifeBuoy className="size-6" />
          </span>
          <h2 className="mt-4 text-xl font-semibold tracking-tight text-primary-foreground text-balance">
            How can we help you?
          </h2>
          <p className="mt-1 text-sm text-primary-foreground/80">
            Search our knowledge base or browse the resources below.
          </p>
          <div className="relative mt-5">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search help articles..."
              className="h-12 w-full rounded-xl border border-transparent bg-card pl-10 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:ring-2 focus:ring-primary-foreground/40"
            />
          </div>
        </div>
      </Card>

      {/* Channels */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {channels.map((c) => {
          const Icon = c.icon
          return (
            <Card
              key={c.title}
              className="gap-0 rounded-2xl border-border p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {c.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
              <button className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-opacity hover:opacity-80">
                {c.action}
                <ArrowRight className="size-4" />
              </button>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* FAQs */}
        <div className="space-y-4 lg:col-span-2">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-muted-foreground">
              Quick answers to the most common questions.
            </p>
          </div>
          <FaqList />
        </div>

        {/* Side: docs + contact */}
        <div className="space-y-6">
          <Card className="gap-0 rounded-2xl border-border p-5 shadow-sm sm:p-6">
            <h3 className="text-base font-semibold text-foreground">
              Documentation
            </h3>
            <ul className="mt-4 space-y-2">
              {docs.map((d) => {
                const Icon = d.icon
                return (
                  <li key={d.title}>
                    <Link
                      href="#"
                      className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-accent/50"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-foreground">
                          {d.title}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {d.desc}
                        </span>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </Card>

          <Card className="gap-0 rounded-2xl border-border p-5 shadow-sm sm:p-6">
            <h3 className="text-base font-semibold text-foreground">
              Still need help?
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Reach our support team directly.
            </p>
            <div className="mt-4 space-y-3">
              <a
                href="tel:+919825011223"
                className="flex items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:bg-accent/50"
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Phone className="size-4" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">Call us</p>
                  <p className="text-sm font-medium text-foreground">
                    +91 98250 11223
                  </p>
                </div>
              </a>
              <a
                href="mailto:support@maniharlabour.in"
                className="flex items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:bg-accent/50"
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="size-4" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">Email us</p>
                  <p className="text-sm font-medium text-foreground">
                    support@maniharlabour.in
                  </p>
                </div>
              </a>
            </div>
            <button className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90">
              <Ticket className="size-4" />
              Raise a Ticket
            </button>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
