import { FileDown, FileSpreadsheet, Printer } from "lucide-react"
import { DashboardShell } from "@/components/dashboard/shell"
import { ReportCards } from "@/components/reports/report-cards"
import {
  AttendanceTrendChart,
  ProjectAttendanceChart,
  CategoryAttendanceChart,
} from "@/components/reports/report-charts"
import { RecentReports } from "@/components/reports/recent-reports"

export default function ReportsPage() {
  return (
    <DashboardShell
      title="Reports"
      subtitle="Attendance and payroll analytics across all sites"
    >
      {/* Page heading + export actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Reports Dashboard
          </h2>
          <p className="text-sm text-muted-foreground">
            Generate, visualise and export workforce reports.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
            <FileDown className="size-4" />
            Download PDF
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
            <FileSpreadsheet className="size-4" />
            Export Excel
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90">
            <Printer className="size-4" />
            Print Report
          </button>
        </div>
      </div>

      <ReportCards />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <AttendanceTrendChart />
        </div>
        <CategoryAttendanceChart />
      </div>

      <ProjectAttendanceChart />

      <RecentReports />
    </DashboardShell>
  )
}
