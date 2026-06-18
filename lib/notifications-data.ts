export type NotificationType = "attendance" | "payroll" | "worker" | "project"

export type AppNotification = {
  id: string
  type: NotificationType
  title: string
  detail: string
  time: string
  unread: boolean
}

export const notifications: AppNotification[] = [
  {
    id: "1",
    type: "attendance",
    title: "Attendance submitted successfully",
    detail: "Skyline Tower · 178 of 184 workers marked present.",
    time: "8 min ago",
    unread: true,
  },
  {
    id: "2",
    type: "payroll",
    title: "Payroll generated",
    detail: "June 2026 payroll is ready for your approval.",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: "3",
    type: "worker",
    title: "New worker added",
    detail: "Santosh Yadav was onboarded to Metro Bridge.",
    time: "3 hours ago",
    unread: true,
  },
  {
    id: "4",
    type: "project",
    title: "Project completed",
    detail: "Harbor Logistics Phase 1 has been marked complete.",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "5",
    type: "attendance",
    title: "Absence alert",
    detail: "12 workers absent at Airport Terminal today.",
    time: "Yesterday",
    unread: false,
  },
]
