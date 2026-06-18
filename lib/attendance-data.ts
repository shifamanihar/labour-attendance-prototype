import { labourList, type Labour } from "@/lib/labour-data"

export type AttendanceStatus = "present" | "absent" | "half-day" | "leave"

export const attendanceStatusMeta: Record<
  AttendanceStatus,
  { label: string; badge: string; dot: string; cell: string }
> = {
  present: {
    label: "Present",
    badge: "bg-success/10 text-success ring-1 ring-inset ring-success/20",
    dot: "bg-success",
    cell: "bg-success/15 text-success",
  },
  absent: {
    label: "Absent",
    badge:
      "bg-destructive/10 text-destructive ring-1 ring-inset ring-destructive/20",
    dot: "bg-destructive",
    cell: "bg-destructive/15 text-destructive",
  },
  "half-day": {
    label: "Half Day",
    badge: "bg-warning/10 text-warning ring-1 ring-inset ring-warning/25",
    dot: "bg-warning",
    cell: "bg-warning/15 text-warning",
  },
  leave: {
    label: "Leave",
    badge: "bg-primary/10 text-primary ring-1 ring-inset ring-primary/20",
    dot: "bg-primary",
    cell: "bg-primary/15 text-primary",
  },
}

export const supervisors = [
  "Anil Mehta",
  "Sandra Cole",
  "Rohan Joshi",
  "Maria Lopez",
] as const

export type SupervisorName = (typeof supervisors)[number]

// Deterministic project -> supervisor mapping
const projectSupervisor: Record<string, SupervisorName> = {
  "Skyline Tower B": "Anil Mehta",
  "Metro Bridge": "Sandra Cole",
  "Harbor Logistics": "Rohan Joshi",
  "Riverside Mall": "Maria Lopez",
  "Greenfield Estate": "Anil Mehta",
  "Airport Terminal 3": "Sandra Cole",
}

export function getSupervisorForProject(project: string): SupervisorName {
  return projectSupervisor[project] ?? "Anil Mehta"
}

// Simple deterministic pseudo-random generator so data is stable across renders
function seeded(seed: number) {
  let value = seed % 2147483647
  if (value <= 0) value += 2147483646
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

function hashString(input: string) {
  let hash = 0
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

const statusPool: AttendanceStatus[] = [
  "present",
  "present",
  "present",
  "present",
  "half-day",
  "absent",
  "leave",
]

export function getStatusForWorkerOnDate(
  workerId: string,
  date: string,
): AttendanceStatus {
  const rand = seeded(hashString(workerId + date))
  const index = Math.floor(rand() * statusPool.length)
  return statusPool[index]
}

export function getOvertimeForWorkerOnDate(
  workerId: string,
  date: string,
): number {
  const rand = seeded(hashString(workerId + date + "ot"))
  const r = rand()
  if (r < 0.5) return 0
  return Math.round(r * 4)
}

export type DailyRecord = {
  worker: Labour
  status: AttendanceStatus
  overtime: number
  remarks: string
}

const remarkPool: Record<AttendanceStatus, string> = {
  present: "",
  absent: "No show",
  "half-day": "Left after lunch",
  leave: "Approved leave",
}

export function buildDailyRecords(date: string): DailyRecord[] {
  return labourList
    .filter((w) => w.status !== "inactive")
    .map((worker) => {
      const status = getStatusForWorkerOnDate(worker.id, date)
      return {
        worker,
        status,
        overtime: getOvertimeForWorkerOnDate(worker.id, date),
        remarks: remarkPool[status],
      }
    })
}

export type HistoryRow = {
  id: string
  date: string
  displayDate: string
  project: string
  supervisor: SupervisorName
  present: number
  absent: number
  halfDay: number
  leave: number
  total: number
}

export const projectsForHistory = Object.keys(projectSupervisor)

export function buildHistory(days = 30): HistoryRow[] {
  const rows: HistoryRow[] = []
  const today = new Date("2026-06-18")

  for (let d = 0; d < days; d++) {
    const date = new Date(today)
    date.setDate(today.getDate() - d)
    const iso = date.toISOString().slice(0, 10)
    const displayDate = date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })

    for (const project of projectsForHistory) {
      const projectWorkers = labourList.filter(
        (w) => w.project === project && w.status !== "inactive",
      )
      if (projectWorkers.length === 0) continue

      let present = 0
      let absent = 0
      let halfDay = 0
      let leave = 0

      for (const w of projectWorkers) {
        const status = getStatusForWorkerOnDate(w.id, iso)
        if (status === "present") present++
        else if (status === "absent") absent++
        else if (status === "half-day") halfDay++
        else leave++
      }

      rows.push({
        id: `${iso}-${project}`,
        date: iso,
        displayDate,
        project,
        supervisor: getSupervisorForProject(project),
        present,
        absent,
        halfDay,
        leave,
        total: projectWorkers.length,
      })
    }
  }

  return rows
}

export type MonthDay = {
  date: number
  iso: string
  status: AttendanceStatus | null
}

export function buildMonthCalendar(
  workerId: string,
  year: number,
  month: number, // 0-indexed
): MonthDay[] {
  const firstDay = new Date(year, month, 1)
  const startWeekday = firstDay.getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells: MonthDay[] = []

  for (let i = 0; i < startWeekday; i++) {
    cells.push({ date: 0, iso: `pad-${i}`, status: null })
  }

  const today = new Date("2026-06-18")
  for (let day = 1; day <= daysInMonth; day++) {
    const dateObj = new Date(year, month, day)
    const iso = dateObj.toISOString().slice(0, 10)
    const isFuture = dateObj > today
    const isSunday = dateObj.getDay() === 0
    cells.push({
      date: day,
      iso,
      status:
        isFuture || isSunday
          ? null
          : getStatusForWorkerOnDate(workerId, iso),
    })
  }

  return cells
}

export function summarizeStatuses(statuses: AttendanceStatus[]) {
  const summary = { present: 0, absent: 0, "half-day": 0, leave: 0 }
  for (const s of statuses) summary[s]++
  return summary
}

export function getWorkerById(id: string): Labour | undefined {
  return labourList.find((w) => w.id === id)
}
