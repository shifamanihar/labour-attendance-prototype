import { DashboardShell } from "@/components/dashboard/shell"
import { AttendanceTabs } from "@/components/attendance/attendance-tabs"
import { AttendanceCalendar } from "@/components/attendance/attendance-calendar"

export default function AttendanceCalendarPage() {
  return (
    <DashboardShell
      title="Monthly Calendar"
      subtitle="Visualize a worker's monthly attendance pattern"
    >
      <AttendanceTabs />
      <AttendanceCalendar />
    </DashboardShell>
  )
}
