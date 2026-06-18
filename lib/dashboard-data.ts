export const stats = [
  {
    key: "total",
    label: "Total Labour",
    value: 1284,
    delta: "+4.2%",
    trend: "up" as const,
    caption: "vs last month",
    icon: "users",
  },
  {
    key: "present",
    label: "Present Today",
    value: 1042,
    delta: "+1.8%",
    trend: "up" as const,
    caption: "81% of workforce",
    icon: "userCheck",
  },
  {
    key: "absent",
    label: "Absent Today",
    value: 242,
    delta: "-0.9%",
    trend: "down" as const,
    caption: "19% of workforce",
    icon: "userX",
  },
  {
    key: "projects",
    label: "Active Projects",
    value: 18,
    delta: "+2",
    trend: "up" as const,
    caption: "across 6 sites",
    icon: "hardHat",
  },
]

export const weeklyAttendance = [
  { day: "Mon", present: 980, absent: 304 },
  { day: "Tue", present: 1024, absent: 260 },
  { day: "Wed", present: 1102, absent: 182 },
  { day: "Thu", present: 1058, absent: 226 },
  { day: "Fri", present: 1042, absent: 242 },
  { day: "Sat", present: 864, absent: 420 },
  { day: "Sun", present: 412, absent: 872 },
]

export const monthlyAttendance = [
  { month: "Jan", rate: 86 },
  { month: "Feb", rate: 88 },
  { month: "Mar", rate: 84 },
  { month: "Apr", rate: 90 },
  { month: "May", rate: 92 },
  { month: "Jun", rate: 89 },
  { month: "Jul", rate: 91 },
  { month: "Aug", rate: 93 },
  { month: "Sep", rate: 90 },
  { month: "Oct", rate: 94 },
  { month: "Nov", rate: 92 },
  { month: "Dec", rate: 95 },
]

export type ActivityStatus = "present" | "absent" | "late"

export const recentActivity: {
  id: string
  name: string
  role: string
  project: string
  time: string
  status: ActivityStatus
}[] = [
  {
    id: "1",
    name: "Ram Avatar",
    role: "Mason",
    project: "Skyline Tower B",
    time: "08:02 AM",
    status: "present",
  },
  {
    id: "2",
    name: "Santosh Yadav",
    role: "Electrician",
    project: "Metro Bridge",
    time: "08:14 AM",
    status: "present",
  },
  {
    id: "3",
    name: "Suresh Patel",
    role: "Welder",
    project: "Harbor Logistics",
    time: "09:21 AM",
    status: "late",
  },
  {
    id: "4",
    name: "Lakhan Singh",
    role: "Foreman",
    project: "Skyline Tower B",
    time: "—",
    status: "absent",
  },
  {
    id: "5",
    name: "Tulsi Kumar",
    role: "Carpenter",
    project: "Riverside Mall",
    time: "07:58 AM",
    status: "present",
  },
  {
    id: "6",
    name: "Manoj Ganjhu",
    role: "Site Engineer",
    project: "Metro Bridge",
    time: "08:45 AM",
    status: "late",
  },
]
