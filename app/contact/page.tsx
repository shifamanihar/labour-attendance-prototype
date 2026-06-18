import {
  Building2,
  User,
  MapPin,
  Phone,
  Mail,
  Clock,
  MapPinned,
  type LucideIcon,
} from "lucide-react"
import { DashboardShell } from "@/components/dashboard/shell"
import { Card } from "@/components/ui/card"
import { ContactForm } from "@/components/contact/contact-form"

const details: { icon: LucideIcon; label: string; value: string }[] = [
  { icon: Building2, label: "Company", value: "Manihar Labour Contractor" },
  { icon: User, label: "Owner", value: "Arshad Ali Manihar" },
  {
    icon: MapPin,
    label: "Address",
    value: "GIDC Industrial Estate, Ankleshwar, Gujarat 393002, India",
  },
  { icon: Phone, label: "Phone", value: "+91 98250 11223" },
  { icon: Mail, label: "Email", value: "contact@maniharlabour.in" },
  { icon: Clock, label: "Working Hours", value: "Mon – Sat · 9:00 AM – 7:00 PM" },
]

export default function ContactPage() {
  return (
    <DashboardShell
      title="Contact Us"
      subtitle="Get in touch with Manihar Labour Contractor"
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          We&apos;d love to hear from you
        </h2>
        <p className="text-sm text-muted-foreground">
          Reach out for labour supply, project collaboration or any enquiry.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Contact info */}
        <div className="space-y-6">
          <Card className="gap-0 rounded-2xl border-border p-5 shadow-sm sm:p-6">
            <h3 className="text-base font-semibold text-foreground">
              Company Details
            </h3>
            <ul className="mt-4 space-y-4">
              {details.map((d) => {
                const Icon = d.icon
                return (
                  <li key={d.label} className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">{d.label}</p>
                      <p className="text-sm font-medium text-foreground">
                        {d.value}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Card>

          {/* Map placeholder */}
          <Card className="gap-0 overflow-hidden rounded-2xl border-border p-0 shadow-sm">
            <div className="flex h-48 flex-col items-center justify-center gap-2 bg-secondary text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPinned className="size-6" />
              </span>
              <p className="text-sm font-medium text-foreground">
                Ankleshwar, Gujarat
              </p>
              <p className="text-xs text-muted-foreground">
                Google Maps embed placeholder
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-border px-4 py-3">
              <p className="text-sm text-muted-foreground">
                GIDC Industrial Estate
              </p>
              <button className="text-sm font-medium text-primary transition-opacity hover:opacity-80">
                Get directions
              </button>
            </div>
          </Card>
        </div>

        {/* Form */}
        <Card className="gap-0 rounded-2xl border-border p-5 shadow-sm sm:p-6 lg:col-span-2">
          <h3 className="text-base font-semibold text-foreground">
            Send us a message
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Fill out the form and our team will get back to you.
          </p>
          <div className="mt-5">
            <ContactForm />
          </div>
        </Card>
      </div>
    </DashboardShell>
  )
}
