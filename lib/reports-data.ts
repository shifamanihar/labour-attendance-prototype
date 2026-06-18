export const reportSummary = [
  {
    key: "today",
    label: "Today's Attendance",
    value: "1,042",
    sub: "of 1,284 workers",
    delta: "81.2%",
    trend: "up" as const,
    icon: "calendar",
  },
  {
    key: "weekly",
    label: "Weekly Attendance",
    value: "89.4%",
    sub: "avg. this week",
    delta: "+2.1%",
    trend: "up" as const,
    icon: "week",
  },
  {
    key: "monthly",
    label: "Monthly Attendance",
    value: "91.0%",
    sub: "June 2026",
    delta: "+1.4%",
    trend: "up" as const,
    icon: "month",
  },
  {
    key: "salary",
    label: "Salary Disbursed",
    value: "₹48.2L",
    sub: "this month",
    delta: "+6.3%",
    trend: "up" as const,
    icon: "salary",
  },
]

export const attendanceTrend = [
  { date: "Week 1", present: 88, absent: 12 },
  { date: "Week 2", present: 90, absent: 10 },
  { date: "Week 3", present: 86, absent: 14 },
  { date: "Week 4", present: 92, absent: 8 },
]

export const projectAttendance = [
  { project: "Skyline Tower B", rate: 94 },
  { project: "Metro Bridge", rate: 88 },
  { project: "Harbor Logistics", rate: 91 },
  { project: "Riverside Mall", rate: 85 },
  { project: "Greenfield Estate", rate: 90 },
  { project: "Airport Terminal 3", rate: 87 },
]

export const categoryAttendance = [
  { name: "Mason", value: 320, fill: "var(--chart-1)" },
  { name: "Electrician", value: 210, fill: "var(--chart-2)" },
  { name: "Carpenter", value: 180, fill: "var(--chart-3)" },
  { name: "Welder", value: 140, fill: "var(--chart-4)" },
  { name: "Helper", value: 192, fill: "var(--chart-5)" },
]

export const recentReports = [
  { name: "Daily Attendance — 18 Jun 2026", type: "Daily", site: "All sites", size: "248 KB" },
  { name: "Weekly Summary — Week 24", type: "Weekly", site: "All sites", size: "512 KB" },
  { name: "Monthly Payroll — May 2026", type: "Salary", site: "All sites", size: "1.2 MB" },
  { name: "Skyline Tower B — Productivity", type: "Project", site: "Skyline Tower B", size: "684 KB" },
]
