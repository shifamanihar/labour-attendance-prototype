import { DashboardShell } from "@/components/dashboard/shell"
import { AttendanceTabs } from "@/components/attendance/attendance-tabs"
import { AttendanceHistory } from "@/components/attendance/attendance-history"

export default function AttendanceHistoryPage() {
  return (
    <DashboardShell
      title="Attendance History"
      subtitle="Review past attendance records by date and project"
    >
      <AttendanceTabs />
      <AttendanceHistory />
    </DashboardShell>
  )
}
