import { CalendarCheck } from "lucide-react"
import { DashboardShell } from "@/components/dashboard/shell"
import { StatCards } from "@/components/dashboard/stat-cards"
import { WeeklyChart } from "@/components/dashboard/weekly-chart"
import { MonthlyChart } from "@/components/dashboard/monthly-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { QuickActions } from "@/components/dashboard/quick-actions"

export default function Page() {
  return (
    <DashboardShell title="Dashboard" subtitle="Friday, 18 June 2026 · All sites">
      {/* Page heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Attendance Overview
          </h2>
          <p className="text-sm text-muted-foreground">
            Track your workforce across every active construction site.
          </p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90">
          <CalendarCheck className="size-4" />
          Mark Attendance
        </button>
      </div>

      {/* KPI cards */}
      <StatCards />

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <WeeklyChart />
        <MonthlyChart />
      </div>

      {/* Activity + quick actions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
        <QuickActions />
      </div>
    </DashboardShell>
  )
}
