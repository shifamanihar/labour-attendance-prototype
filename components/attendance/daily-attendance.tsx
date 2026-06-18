"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  Search,
  Save,
  RotateCcw,
  CheckCheck,
  FileBarChart,
  CalendarDays,
  Eye,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  attendanceStatusMeta,
  buildDailyRecords,
  getSupervisorForProject,
  supervisors,
  type AttendanceStatus,
} from "@/lib/attendance-data"
import { getInitials, projects } from "@/lib/labour-data"
import { cn } from "@/lib/utils"

const statusOrder: AttendanceStatus[] = [
  "present",
  "absent",
  "half-day",
  "leave",
]

const filterOptions = [
  { value: "all", label: "All Categories" },
  { value: "present", label: "Present" },
  { value: "absent", label: "Absent" },
  { value: "half-day", label: "Half Day" },
  { value: "leave", label: "Leave" },
]

export function DailyAttendance() {
  const [date, setDate] = useState("2026-06-18")
  const [project, setProject] = useState("all")
  const [supervisor, setSupervisor] = useState("all")
  const [query, setQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  // Build the baseline records for the selected date, then keep editable state
  const baseline = useMemo(() => buildDailyRecords(date), [date])
  const [edits, setEdits] = useState<
    Record<string, { status: AttendanceStatus; overtime: number; remarks: string }>
  >({})

  // Reset edits when the date changes
  const [trackedDate, setTrackedDate] = useState(date)
  if (trackedDate !== date) {
    setTrackedDate(date)
    setEdits({})
  }

  const records = useMemo(() => {
    return baseline.map((r) => {
      const edit = edits[r.worker.id]
      return edit ? { ...r, ...edit } : r
    })
  }, [baseline, edits])

  const filtered = useMemo(() => {
    return records.filter((r) => {
      const matchesQuery =
        r.worker.name.toLowerCase().includes(query.toLowerCase()) ||
        r.worker.id.toLowerCase().includes(query.toLowerCase())
      const matchesProject = project === "all" || r.worker.project === project
      const matchesSupervisor =
        supervisor === "all" ||
        getSupervisorForProject(r.worker.project) === supervisor
      const matchesStatus = statusFilter === "all" || r.status === statusFilter
      return matchesQuery && matchesProject && matchesSupervisor && matchesStatus
    })
  }, [records, query, project, supervisor, statusFilter])

  const summary = useMemo(() => {
    const counts = { present: 0, absent: 0, "half-day": 0, leave: 0 }
    for (const r of filtered) counts[r.status]++
    return counts
  }, [filtered])

  function currentFor(workerId: string) {
    const edit = edits[workerId]
    if (edit) return edit
    const base = baseline.find((b) => b.worker.id === workerId)!
    return { status: base.status, overtime: base.overtime, remarks: base.remarks }
  }

  function setStatus(workerId: string, status: AttendanceStatus) {
    setEdits((prev) => ({
      ...prev,
      [workerId]: { ...currentFor(workerId), status },
    }))
  }

  function setOvertime(workerId: string, overtime: number) {
    setEdits((prev) => ({
      ...prev,
      [workerId]: {
        ...currentFor(workerId),
        overtime: Number.isNaN(overtime) ? 0 : overtime,
      },
    }))
  }

  function setRemarks(workerId: string, remarks: string) {
    setEdits((prev) => ({
      ...prev,
      [workerId]: { ...currentFor(workerId), remarks },
    }))
  }

  function markAllPresent() {
    setEdits((prev) => {
      const next = { ...prev }
      for (const r of filtered) {
        next[r.worker.id] = {
          status: "present",
          overtime: r.overtime,
          remarks: r.remarks,
        }
      }
      return next
    })
  }

  function resetAll() {
    setEdits({})
  }

  return (
    <div className="space-y-6">
      {/* Top controls */}
      <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Date
            </label>
            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Project
            </label>
            <Select value={project} onValueChange={(v) => setProject(v ?? "all")}>
              <SelectTrigger className="h-10 w-full rounded-xl">
                <SelectValue>
                  {(value) => (value === "all" ? "All Projects" : value)}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Projects</SelectItem>
                {projects.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Supervisor
            </label>
            <Select
              value={supervisor}
              onValueChange={(v) => setSupervisor(v ?? "all")}
            >
              <SelectTrigger className="h-10 w-full rounded-xl">
                <SelectValue>
                  {(value) =>
                    value === "all" ? "All Supervisors" : value
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Supervisors</SelectItem>
                {supervisors.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Search Worker
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Name or worker ID..."
                className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
              />
            </div>
          </div>
        </div>

        {/* Status filter chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {filterOptions.map((opt) => {
            const isActive = statusFilter === opt.value
            return (
              <button
                key={opt.value}
                onClick={() => setStatusFilter(opt.value)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                    : "bg-secondary text-secondary-foreground hover:bg-accent",
                )}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Summary pills */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {statusOrder.map((s) => {
          const meta = attendanceStatusMeta[s]
          return (
            <div
              key={s}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm"
            >
              <span className={cn("size-2.5 rounded-full", meta.dot)} />
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {summary[s]}
                </p>
                <p className="text-xs text-muted-foreground">{meta.label}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90">
          <Save className="size-4" />
          Save Attendance
        </button>
        <button
          onClick={markAllPresent}
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
        >
          <CheckCheck className="size-4" />
          Mark All Present
        </button>
        <button
          onClick={resetAll}
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
        >
          <RotateCcw className="size-4" />
          Reset
        </button>
        <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
          <FileBarChart className="size-4" />
          Generate Daily Report
        </button>
      </div>

      {/* Attendance table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="w-10 pl-5">
                  <input
                    type="checkbox"
                    className="size-4 rounded border-input accent-primary"
                    aria-label="Select all"
                  />
                </TableHead>
                <TableHead>Photo</TableHead>
                <TableHead>Worker ID</TableHead>
                <TableHead>Worker Name</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Attendance Status</TableHead>
                <TableHead>Overtime (hrs)</TableHead>
                <TableHead>Remarks</TableHead>
                <TableHead className="pr-5 text-right">View</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={10}
                    className="py-12 text-center text-sm text-muted-foreground"
                  >
                    No workers match your filters.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((r) => (
                  <TableRow
                    key={r.worker.id}
                    className="border-border transition-colors hover:bg-accent/40"
                  >
                    <TableCell className="pl-5">
                      <input
                        type="checkbox"
                        className="size-4 rounded border-input accent-primary"
                        aria-label={`Select ${r.worker.name}`}
                      />
                    </TableCell>
                    <TableCell>
                      <Avatar className="size-9">
                        <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                          {getInitials(r.worker.name)}
                        </AvatarFallback>
                      </Avatar>
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {r.worker.id}
                    </TableCell>
                    <TableCell className="font-medium text-foreground">
                      {r.worker.name}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {r.worker.project}
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-lg bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                        {r.worker.category}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {statusOrder.map((s) => {
                          const meta = attendanceStatusMeta[s]
                          const isActive = r.status === s
                          return (
                            <button
                              key={s}
                              onClick={() => setStatus(r.worker.id, s)}
                              className={cn(
                                "rounded-lg px-2 py-1 text-xs font-medium transition-colors",
                                isActive
                                  ? meta.cell
                                  : "text-muted-foreground hover:bg-accent",
                              )}
                              aria-pressed={isActive}
                              title={meta.label}
                            >
                              {meta.label}
                            </button>
                          )
                        })}
                      </div>
                    </TableCell>
                    <TableCell>
                      <input
                        type="number"
                        min={0}
                        max={12}
                        value={r.overtime}
                        onChange={(e) =>
                          setOvertime(r.worker.id, parseInt(e.target.value, 10))
                        }
                        disabled={r.status === "absent" || r.status === "leave"}
                        className="h-9 w-16 rounded-lg border border-input bg-background px-2 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </TableCell>
                    <TableCell>
                      <input
                        type="text"
                        value={r.remarks}
                        onChange={(e) => setRemarks(r.worker.id, e.target.value)}
                        placeholder="Add remark..."
                        className="h-9 w-40 rounded-lg border border-input bg-background px-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
                      />
                    </TableCell>
                    <TableCell className="pr-5 text-right">
                      <Link
                        href={`/attendance/${r.worker.id}`}
                        className="inline-flex rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                        aria-label={`View ${r.worker.name} details`}
                      >
                        <Eye className="size-4" />
                      </Link>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        <div className="border-t border-border p-4 text-sm text-muted-foreground sm:px-5">
          {filtered.length} workers shown for{" "}
          <span className="font-medium text-foreground">{date}</span>
        </div>
      </div>
    </div>
  )
}
