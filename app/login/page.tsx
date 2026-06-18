import type { Metadata } from "next"
import { LoginForm } from "@/components/auth/login-form"
import { HardHat, ShieldCheck, Clock, BarChart3 } from "lucide-react"

export const metadata: Metadata = {
  title: "Sign In — SiteForce Labour Suite",
  description: "Sign in to manage your construction workforce attendance.",
}

const highlights = [
  { icon: Clock, label: "Real-time check-ins", desc: "Biometric and mobile attendance sync" },
  { icon: BarChart3, label: "Live workforce insights", desc: "Site-wise productivity at a glance" },
  { icon: ShieldCheck, label: "Enterprise-grade security", desc: "Role-based access and audit trails" },
]

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background lg:flex-row">
      {/* Left: form */}
      <div className="flex flex-1 flex-col px-6 py-8 sm:px-10 lg:px-16">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <HardHat className="size-5" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-foreground">SiteForce</p>
            <p className="text-xs text-muted-foreground">Labour Suite</p>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Welcome Back
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Sign in to continue managing your workforce.
              </p>
            </div>
            <LoginForm />
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground lg:text-left">
          &copy; 2026 SiteForce Labour Suite. All rights reserved.
        </p>
      </div>

      {/* Right: illustration */}
      <div className="relative hidden w-full max-w-xl flex-col justify-between overflow-hidden border-l border-border bg-secondary p-12 lg:flex">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <HardHat className="size-3.5" />
            Construction Workforce Platform
          </span>
          <h2 className="mt-6 max-w-sm text-3xl font-semibold leading-tight tracking-tight text-foreground text-balance">
            Manage every worker, every site, in one place.
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Track attendance, payroll and productivity across your entire
            construction workforce with confidence.
          </p>
        </div>

        <div className="relative my-8 overflow-hidden rounded-2xl border border-border shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/login-construction.png"
            alt="Construction workers at a building site with attendance dashboard"
            className="h-64 w-full object-cover"
          />
        </div>

        <div className="space-y-3">
          {highlights.map((h) => {
            const Icon = h.icon
            return (
              <div
                key={h.label}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{h.label}</p>
                  <p className="text-xs text-muted-foreground">{h.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </main>
  )
}
