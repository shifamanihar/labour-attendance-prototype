export type UserStatus = "active" | "invited" | "inactive"

export type SystemUser = {
  id: string
  name: string
  role: string
  phone: string
  email: string
  department: string
  status: UserStatus
  avatar?: string
}

export const departments = [
  "Management",
  "Human Resources",
  "Operations",
  "Site Supervision",
] as const

export const roles = [
  "Managing Director",
  "Company Head",
  "HR Manager",
  "Site Supervisor",
  "Supervisor",
] as const

export const userList: SystemUser[] = [
  {
    id: "MLC-0001",
    name: "Arshad Ali Manihar",
    role: "Managing Director",
    phone: "+91 98250 11223",
    email: "arshad.manihar@maniharlabour.in",
    department: "Management",
    status: "active",
    avatar: "/team/arshad-manihar.png",
  },
  {
    id: "MLC-0002",
    name: "Maqsood Ali Manihar",
    role: "Company Head",
    phone: "+91 98250 11224",
    email: "maqsood.manihar@maniharlabour.in",
    department: "Management",
    status: "active",
    avatar: "/team/maqsood-manihar.png",
  },
  {
    id: "MLC-0014",
    name: "Aamir Shaikh",
    role: "HR Manager",
    phone: "+91 99780 45612",
    email: "aamir.shaikh@maniharlabour.in",
    department: "Human Resources",
    status: "active",
  },
  {
    id: "MLC-0021",
    name: "Imran Patel",
    role: "Site Supervisor",
    phone: "+91 97250 88134",
    email: "imran.patel@maniharlabour.in",
    department: "Site Supervision",
    status: "active",
  },
  {
    id: "MLC-0027",
    name: "Rahul Singh",
    role: "Supervisor",
    phone: "+91 96010 23457",
    email: "rahul.singh@maniharlabour.in",
    department: "Operations",
    status: "invited",
  },
]

const statusStyles: Record<UserStatus, { label: string; className: string }> = {
  active: {
    label: "Active",
    className: "bg-success/10 text-success ring-1 ring-inset ring-success/20",
  },
  invited: {
    label: "Invited",
    className: "bg-warning/10 text-warning ring-1 ring-inset ring-warning/25",
  },
  inactive: {
    label: "Inactive",
    className: "bg-muted text-muted-foreground ring-1 ring-inset ring-border",
  },
}

export function getUserStatusStyle(status: UserStatus) {
  return statusStyles[status]
}
