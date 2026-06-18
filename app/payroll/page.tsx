import { Wallet, Clock4, CheckCircle2, FileDown, Sparkles } from "lucide-react"
import { DashboardShell } from "@/components/dashboard/shell"
import { Card } from "@/components/ui/card"
import { PayrollTable } from "@/components/payroll/payroll-table"

const summary = [
  {
    label: "Total Payroll",
    value: "₹42.6L",
    sub: "June 2026 cycle",
    icon: Wallet,
    accent: "bg-primary/10 text-primary",
  },
  {
    label: "Pending Payments",
    value: "₹6.8L",
    sub: "18 workers awaiting",
    icon: Clock4,
    accent: "bg-warning/10 text-warning",
  },
  {
    label: "Paid Workers",
    value: "1,066",
    sub: "of 1,284 workers",
    icon: CheckCircle2,
    accent: "bg-success/10 text-success",
  },
]

export default function PayrollPage() {
  return (
    <DashboardShell
      title="Payroll"
      subtitle="June 2026 cycle · All sites"
    >
      {/* Page heading + actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Payroll Management
          </h2>
          <p className="text-sm text-muted-foreground">
            Review wages, overtime and disburse worker salaries.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
            <FileDown className="size-4" />
            Export PDF
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90">
            <Sparkles className="size-4" />
            Generate Payroll
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {summary.map((item) => {
          const Icon = item.icon
          return (
            <Card
              key={item.label}
              className="gap-0 rounded-2xl border-border p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className={`flex size-11 items-center justify-center rounded-xl ${item.accent}`}>
                <Icon className="size-5" />
              </div>
              <p className="mt-4 text-sm font-medium text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{item.sub}</p>
            </Card>
          )
        })}
      </div>

      <PayrollTable />
    </DashboardShell>
  )
}
