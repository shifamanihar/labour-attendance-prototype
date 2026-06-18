"use client"

import { useState } from "react"
import {
  Building2,
  CalendarClock,
  Clock,
  Bell,
  Palette,
  UserCog,
  ShieldCheck,
  DatabaseBackup,
  Check,
  Sun,
  Moon,
  Monitor,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Toggle } from "@/components/settings/toggle"
import { cn } from "@/lib/utils"

const inputClass =
  "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"

const sections = [
  { id: "company", label: "Company Information", icon: Building2 },
  { id: "attendance", label: "Attendance Rules", icon: CalendarClock },
  { id: "hours", label: "Working Hours", icon: Clock },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "theme", label: "Theme", icon: Palette },
  { id: "preferences", label: "User Preferences", icon: UserCog },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "backup", label: "Backup", icon: DatabaseBackup },
]

function SectionCard({
  id,
  icon: Icon,
  title,
  description,
  children,
}: {
  id: string
  icon: typeof Building2
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <Card id={id} className="scroll-mt-24 gap-0 rounded-2xl border-border p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-3 border-b border-border pb-4">
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
        <div>
          <h3 className="text-base font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      {children}
    </Card>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">{label}</label>
      {children}
    </div>
  )
}

function ToggleRow({
  title,
  description,
  defaultChecked,
}: {
  title: string
  description: string
  defaultChecked?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border p-4">
      <div>
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <Toggle defaultChecked={defaultChecked} label={title} />
    </div>
  )
}

const themeOptions = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
]

export function SettingsPanels() {
  const [active, setActive] = useState("company")
  const [theme, setTheme] = useState("light")

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
      {/* Section nav */}
      <nav className="hidden lg:block">
        <div className="sticky top-24 space-y-1">
          {sections.map((s) => {
            const Icon = s.icon
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setActive(s.id)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active === s.id
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                    : "text-foreground hover:bg-accent",
                )}
              >
                <Icon className="size-4 shrink-0" />
                {s.label}
              </a>
            )
          })}
        </div>
      </nav>

      {/* Panels */}
      <div className="space-y-6">
        <SectionCard
          id="company"
          icon={Building2}
          title="Company Information"
          description="Details shown across reports and payslips."
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Company Name">
              <input defaultValue="SiteForce Constructions Pvt. Ltd." className={inputClass} />
            </Field>
            <Field label="Registration No.">
              <input defaultValue="U45200KA2018PTC112233" className={inputClass} />
            </Field>
            <Field label="Contact Email">
              <input defaultValue="ops@siteforce.io" className={inputClass} />
            </Field>
            <Field label="Contact Phone">
              <input defaultValue="+91 80 4567 8900" className={inputClass} />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Registered Address">
                <textarea
                  rows={2}
                  defaultValue="4th Floor, Prestige Tower, MG Road, Bengaluru 560001"
                  className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
                />
              </Field>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          id="attendance"
          icon={CalendarClock}
          title="Attendance Rules"
          description="Define how attendance is captured and validated."
        >
          <div className="space-y-3">
            <ToggleRow
              title="Geo-fenced check-in"
              description="Workers can only mark attendance within site boundaries."
              defaultChecked
            />
            <ToggleRow
              title="Biometric verification"
              description="Require fingerprint or face scan at check-in."
              defaultChecked
            />
            <ToggleRow
              title="Allow manual entry"
              description="Supervisors can add attendance manually."
            />
            <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
              <Field label="Late mark after (minutes)">
                <input type="number" defaultValue={15} className={inputClass} />
              </Field>
              <Field label="Half-day threshold (hours)">
                <input type="number" defaultValue={4} className={inputClass} />
              </Field>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          id="hours"
          icon={Clock}
          title="Working Hours"
          description="Standard shift timing and overtime policy."
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Shift Start">
              <input type="time" defaultValue="08:00" className={inputClass} />
            </Field>
            <Field label="Shift End">
              <input type="time" defaultValue="17:00" className={inputClass} />
            </Field>
            <Field label="Standard hours / day">
              <input type="number" defaultValue={8} className={inputClass} />
            </Field>
            <Field label="Overtime rate (× wage)">
              <input type="number" step="0.25" defaultValue={1.5} className={inputClass} />
            </Field>
          </div>
        </SectionCard>

        <SectionCard
          id="notifications"
          icon={Bell}
          title="Notifications"
          description="Choose which alerts the team receives."
        >
          <div className="space-y-3">
            <ToggleRow
              title="Daily attendance summary"
              description="Email a summary at the end of each day."
              defaultChecked
            />
            <ToggleRow
              title="Absence alerts"
              description="Notify supervisors when a worker is absent."
              defaultChecked
            />
            <ToggleRow
              title="Payroll reminders"
              description="Remind admins before each payroll cycle."
              defaultChecked
            />
            <ToggleRow
              title="SMS notifications"
              description="Send critical alerts via SMS."
            />
          </div>
        </SectionCard>

        <SectionCard
          id="theme"
          icon={Palette}
          title="Theme"
          description="Personalise the appearance of your workspace."
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {themeOptions.map((opt) => {
              const Icon = opt.icon
              const selected = theme === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTheme(opt.id)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border p-4 text-left transition-colors",
                    selected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:bg-accent",
                  )}
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex-1 text-sm font-medium text-foreground">
                    {opt.label}
                  </span>
                  {selected && (
                    <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check className="size-3" />
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </SectionCard>

        <SectionCard
          id="preferences"
          icon={UserCog}
          title="User Preferences"
          description="Regional and display defaults for your account."
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Language">
              <select className={inputClass} defaultValue="en">
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="ta">Tamil</option>
                <option value="kn">Kannada</option>
              </select>
            </Field>
            <Field label="Time Zone">
              <select className={inputClass} defaultValue="ist">
                <option value="ist">India Standard Time (GMT+5:30)</option>
                <option value="gst">Gulf Standard Time (GMT+4)</option>
                <option value="utc">UTC</option>
              </select>
            </Field>
            <Field label="Currency">
              <select className={inputClass} defaultValue="inr">
                <option value="inr">₹ Indian Rupee (INR)</option>
                <option value="usd">$ US Dollar (USD)</option>
                <option value="aed">د.إ UAE Dirham (AED)</option>
              </select>
            </Field>
            <Field label="Date Format">
              <select className={inputClass} defaultValue="dmy">
                <option value="dmy">DD/MM/YYYY</option>
                <option value="mdy">MM/DD/YYYY</option>
                <option value="ymd">YYYY-MM-DD</option>
              </select>
            </Field>
          </div>
        </SectionCard>

        <SectionCard
          id="security"
          icon={ShieldCheck}
          title="Security"
          description="Protect your account and workspace access."
        >
          <div className="space-y-3">
            <ToggleRow
              title="Two-factor authentication"
              description="Require a verification code at sign in."
              defaultChecked
            />
            <ToggleRow
              title="Single sign-on (SSO)"
              description="Allow login via your company identity provider."
            />
            <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
              <Field label="Session timeout (minutes)">
                <input type="number" defaultValue={30} className={inputClass} />
              </Field>
              <Field label="Password expiry (days)">
                <input type="number" defaultValue={90} className={inputClass} />
              </Field>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          id="backup"
          icon={DatabaseBackup}
          title="Backup"
          description="Automatic backups of your workspace data."
        >
          <div className="space-y-3">
            <ToggleRow
              title="Automatic daily backup"
              description="Back up attendance and payroll data every night."
              defaultChecked
            />
            <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
              <Field label="Backup frequency">
                <select className={inputClass} defaultValue="daily">
                  <option value="hourly">Hourly</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
              </Field>
              <Field label="Retention period">
                <select className={inputClass} defaultValue="90">
                  <option value="30">30 days</option>
                  <option value="90">90 days</option>
                  <option value="365">1 year</option>
                </select>
              </Field>
            </div>
            <p className="text-xs text-muted-foreground">
              Last backup: 18 June 2026, 02:00 AM · 1.4 GB
            </p>
          </div>
        </SectionCard>

        {/* Save bar */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent">
            Discard Changes
          </button>
          <button className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}
