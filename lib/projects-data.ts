export type ProjectStatus = "on-track" | "delayed" | "completed" | "planning"

export type Project = {
  id: string
  name: string
  image: string
  client: string
  location: string
  type: string
  startDate: string
  completion: string
  supervisor: string
  workers: number
  progress: number
  budget: string
  status: ProjectStatus
}

export const projectList: Project[] = [
  {
    id: "PRJ-01",
    name: "Skyline Tower",
    image: "/projects/skyline-tower.png",
    client: "Adani Realty",
    location: "Ahmedabad, Gujarat",
    type: "Commercial High-Rise",
    startDate: "10 Jan 2025",
    completion: "Dec 2026",
    supervisor: "Lakhan Singh",
    workers: 184,
    progress: 72,
    budget: "₹ 48.5 Cr",
    status: "on-track",
  },
  {
    id: "PRJ-02",
    name: "Metro Bridge",
    image: "/projects/metro-bridge.png",
    client: "Gujarat Metro Rail Corp.",
    location: "Surat, Gujarat",
    type: "Infrastructure",
    startDate: "22 Mar 2025",
    completion: "Aug 2027",
    supervisor: "Manoj Ganjhu",
    workers: 246,
    progress: 54,
    budget: "₹ 132.0 Cr",
    status: "on-track",
  },
  {
    id: "PRJ-03",
    name: "Harbor Logistics",
    image: "/projects/harbor-logistics.png",
    client: "JSW Infrastructure",
    location: "Hazira, Gujarat",
    type: "Warehouse & Logistics",
    startDate: "05 Feb 2024",
    completion: "May 2026",
    supervisor: "Akash Mishra",
    workers: 98,
    progress: 91,
    budget: "₹ 27.8 Cr",
    status: "on-track",
  },
  {
    id: "PRJ-04",
    name: "Airport Terminal",
    image: "/projects/airport-terminal.png",
    client: "Airports Authority of India",
    location: "Vadodara, Gujarat",
    type: "Aviation Infrastructure",
    startDate: "18 Jun 2024",
    completion: "Nov 2026",
    supervisor: "Imran Patel",
    workers: 312,
    progress: 63,
    budget: "₹ 210.0 Cr",
    status: "delayed",
  },
  {
    id: "PRJ-05",
    name: "Greenfield Estate",
    image: "/projects/greenfield-estate.png",
    client: "Godrej Properties",
    location: "Ankleshwar, Gujarat",
    type: "Residential Township",
    startDate: "01 Sep 2025",
    completion: "Feb 2028",
    supervisor: "Raja Ram",
    workers: 156,
    progress: 28,
    budget: "₹ 86.4 Cr",
    status: "on-track",
  },
  {
    id: "PRJ-06",
    name: "Industrial Plant",
    image: "/projects/industrial-plant.png",
    client: "Reliance Industries",
    location: "Jamnagar, Gujarat",
    type: "Manufacturing Facility",
    startDate: "12 Nov 2024",
    completion: "Jul 2026",
    supervisor: "Vijendra Rao",
    workers: 274,
    progress: 78,
    budget: "₹ 165.2 Cr",
    status: "on-track",
  },
  {
    id: "PRJ-07",
    name: "Riverfront Residency",
    image: "/projects/riverfront-residency.png",
    client: "Sun Builders Group",
    location: "Bharuch, Gujarat",
    type: "Residential Complex",
    startDate: "20 Apr 2025",
    completion: "Oct 2027",
    supervisor: "Tulsi Kumar",
    workers: 132,
    progress: 41,
    budget: "₹ 59.0 Cr",
    status: "delayed",
  },
  {
    id: "PRJ-08",
    name: "Solar Energy Park",
    image: "/projects/solar-park.png",
    client: "NTPC Renewable Energy",
    location: "Kutch, Gujarat",
    type: "Renewable Energy",
    startDate: "08 Mar 2026",
    completion: "Sep 2027",
    supervisor: "Suresh Patel",
    workers: 88,
    progress: 12,
    budget: "₹ 94.7 Cr",
    status: "planning",
  },
]

const statusStyles: Record<
  ProjectStatus,
  { label: string; className: string; bar: string }
> = {
  "on-track": {
    label: "On Track",
    className: "bg-success/10 text-success ring-1 ring-inset ring-success/20",
    bar: "bg-success",
  },
  delayed: {
    label: "Delayed",
    className: "bg-warning/10 text-warning ring-1 ring-inset ring-warning/25",
    bar: "bg-warning",
  },
  completed: {
    label: "Completed",
    className: "bg-primary/10 text-primary ring-1 ring-inset ring-primary/20",
    bar: "bg-primary",
  },
  planning: {
    label: "Planning",
    className:
      "bg-muted text-muted-foreground ring-1 ring-inset ring-border",
    bar: "bg-muted-foreground/50",
  },
}

export function getProjectStatusStyle(status: ProjectStatus) {
  return statusStyles[status]
}
