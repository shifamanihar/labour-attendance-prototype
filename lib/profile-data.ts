// Prototype only — static profile of the signed-in user.

export const currentUser = {
  name: "Arshad Ali Manihar",
  role: "Managing Director",
  initials: "AM",
  avatar: "/team/arshad-manihar.png",
  email: "arshad.manihar@maniharlabour.in",
  phone: "+91 98250 11223",
  gender: "Male",
  employeeId: "MLC-0001",
  department: "Management",
  location: "Ankleshwar, Gujarat, India",
  joined: "12 January 2009",
  experience: "16+ years",
  company: "Manihar Labour Contractor",
} as const

export const profilePermissions = [
  { label: "Full system administration", granted: true },
  { label: "Manage users & roles", granted: true },
  { label: "Approve payroll & wages", granted: true },
  { label: "Create & edit projects", granted: true },
  { label: "Export reports & data", granted: true },
  { label: "Configure workspace settings", granted: true },
]

export type ProfileActivity = {
  id: string
  action: string
  detail: string
  time: string
  icon: "check" | "wallet" | "user" | "project" | "report"
}

export const profileActivities: ProfileActivity[] = [
  {
    id: "1",
    action: "Approved monthly payroll",
    detail: "June 2026 payroll cycle · 1,284 workers",
    time: "Today, 09:42 AM",
    icon: "wallet",
  },
  {
    id: "2",
    action: "Added a new project",
    detail: "Solar Energy Park · Bharuch",
    time: "Yesterday, 04:15 PM",
    icon: "project",
  },
  {
    id: "3",
    action: "Onboarded a new supervisor",
    detail: "Imran Patel assigned to Metro Bridge",
    time: "16 June 2026, 11:20 AM",
    icon: "user",
  },
  {
    id: "4",
    action: "Exported attendance report",
    detail: "Q2 workforce attendance · PDF",
    time: "14 June 2026, 06:05 PM",
    icon: "report",
  },
  {
    id: "5",
    action: "Marked project complete",
    detail: "Harbor Logistics Phase 1 handed over",
    time: "10 June 2026, 02:30 PM",
    icon: "check",
  },
]
