export type LabourStatus = "active" | "on-leave" | "inactive"

export type Labour = {
  id: string
  name: string
  phone: string
  project: string
  category: string
  status: LabourStatus
}

export const categories = [
  "Mason",
  "Electrician",
  "Welder",
  "Carpenter",
  "Plumber",
  "Foreman",
  "Site Engineer",
  "Helper",
] as const

export const projects = [
  "Skyline Tower B",
  "Metro Bridge",
  "Harbor Logistics",
  "Riverside Mall",
  "Greenfield Estate",
  "Airport Terminal 3",
] as const

export const labourList: Labour[] = [
  { id: "LB-1042", name: "Ram Avatar", phone: "+91 98765 43210", project: "Skyline Tower B", category: "Mason", status: "active" },
  { id: "LB-1043", name: "Santosh Yadav", phone: "+91 98220 11234", project: "Metro Bridge", category: "Electrician", status: "active" },
  { id: "LB-1044", name: "Suresh Patel", phone: "+91 99100 55678", project: "Harbor Logistics", category: "Welder", status: "on-leave" },
  { id: "LB-1045", name: "Lakhan Singh", phone: "+91 97400 88123", project: "Skyline Tower B", category: "Foreman", status: "active" },
  { id: "LB-1046", name: "Tulsi Kumar", phone: "+91 90080 32145", project: "Riverside Mall", category: "Carpenter", status: "active" },
  { id: "LB-1047", name: "Manoj Ganjhu", phone: "+91 98980 76543", project: "Metro Bridge", category: "Site Engineer", status: "active" },
  { id: "LB-1048", name: "Sunil Verma", phone: "+91 96540 21098", project: "Greenfield Estate", category: "Plumber", status: "inactive" },
  { id: "LB-1049", name: "Raja Ram", phone: "+91 93450 67821", project: "Airport Terminal 3", category: "Mason", status: "active" },
  { id: "LB-1050", name: "Imran Sheikh", phone: "+91 99870 44512", project: "Harbor Logistics", category: "Helper", status: "active" },
  { id: "LB-1051", name: "Anita Desai", phone: "+91 98112 33445", project: "Riverside Mall", category: "Site Engineer", status: "on-leave" },
  { id: "LB-1052", name: "Pappu Lal", phone: "+91 97520 99001", project: "Greenfield Estate", category: "Electrician", status: "active" },
  { id: "LB-1053", name: "Pooja Iyer", phone: "+91 96300 12378", project: "Airport Terminal 3", category: "Helper", status: "active" },
  { id: "LB-1054", name: "Vijendra Rao", phone: "+91 90011 55667", project: "Skyline Tower B", category: "Welder", status: "active" },
  { id: "LB-1055", name: "Ramesh Gupta", phone: "+91 98456 78990", project: "Metro Bridge", category: "Carpenter", status: "inactive" },
  { id: "LB-1056", name: "Akash Mishra", phone: "+91 99230 45612", project: "Harbor Logistics", category: "Foreman", status: "active" },
  { id: "LB-1057", name: "Dinesh Yadav", phone: "+91 97810 23456", project: "Riverside Mall", category: "Plumber", status: "active" },
  { id: "LB-1058", name: "Vikram Singh", phone: "+91 96120 88734", project: "Greenfield Estate", category: "Mason", status: "active" },
  { id: "LB-1059", name: "Geeta Devi", phone: "+91 90450 67712", project: "Airport Terminal 3", category: "Site Engineer", status: "on-leave" },
  { id: "LB-1060", name: "Hassan Ali", phone: "+91 98340 11290", project: "Skyline Tower B", category: "Helper", status: "active" },
  { id: "LB-1061", name: "Mukesh Sahu", phone: "+91 99540 78123", project: "Metro Bridge", category: "Electrician", status: "active" },
  { id: "LB-1062", name: "Meera Nair", phone: "+91 96780 34521", project: "Harbor Logistics", category: "Carpenter", status: "active" },
  { id: "LB-1063", name: "Omar Farooq", phone: "+91 97120 90087", project: "Riverside Mall", category: "Welder", status: "inactive" },
  { id: "LB-1064", name: "Sunita Bai", phone: "+91 90230 45678", project: "Greenfield Estate", category: "Foreman", status: "active" },
  { id: "LB-1065", name: "Arjun Reddy", phone: "+91 98670 22341", project: "Airport Terminal 3", category: "Mason", status: "active" },
]

const statusStyles: Record<LabourStatus, { label: string; className: string }> = {
  active: {
    label: "Active",
    className: "bg-success/10 text-success ring-1 ring-inset ring-success/20",
  },
  "on-leave": {
    label: "On Leave",
    className: "bg-warning/10 text-warning ring-1 ring-inset ring-warning/25",
  },
  inactive: {
    label: "Inactive",
    className:
      "bg-muted text-muted-foreground ring-1 ring-inset ring-border",
  },
}

export function getStatusStyle(status: LabourStatus) {
  return statusStyles[status]
}

export function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}
