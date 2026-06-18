import { DashboardShell } from "@/components/dashboard/shell"
import { AttendanceTabs } from "@/components/attendance/attendance-tabs"
import { DailyAttendance } from "@/components/attendance/daily-attendance"

export default function AttendancePage() {
  return (
    <DashboardShell
      title="Attendance"
      subtitle="Mark and manage daily worker attendance"
    >
      <AttendanceTabs />
      <DailyAttendance />
    </DashboardShell>
  )
}
