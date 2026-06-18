"use client"

import { useMemo, useState } from "react"
import {
  Search,
  Download,
  FileSpreadsheet,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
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
  buildHistory,
  projectsForHistory,
  supervisors,
} from "@/lib/attendance-data"
import { cn } from "@/lib/utils"

const PAGE_SIZE = 10

export function AttendanceHistory() {
  const allRows = useMemo(() => buildHistory(30), [])
  const [query, setQuery] = useState("")
  const [project, setProject] = useState("all")
  const [supervisor, setSupervisor] = useState("all")
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    return allRows.filter((r) => {
      const matchesQuery =
        r.project.toLowerCase().includes(query.toLowerCase()) ||
        r.supervisor.toLowerCase().includes(query.toLowerCase()) ||
        r.displayDate.toLowerCase().includes(query.toLowerCase())
      const matchesProject = project === "all" || r.project === project
      const matchesSupervisor =
        supervisor === "all" || r.supervisor === supervisor
      return matchesQuery && matchesProject && matchesSupervisor
    })
  }, [allRows, query, project, supervisor])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )

  function reset(setter: (v: string) => void, value: string) {
    setter(value)
    setPage(1)
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 border-b border-border p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => reset(setQuery, e.target.value)}
              placeholder="Search by date, project or supervisor..."
              className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
              <FileSpreadsheet className="size-4" />
              Export Excel
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
              <Download className="size-4" />
              Export PDF
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Select
            value={project}
            onValueChange={(v) => reset(setProject, v ?? "all")}
          >
            <SelectTrigger className="h-9 w-full rounded-xl sm:w-52">
              <SelectValue>
                {(value) => (value === "all" ? "All Projects" : value)}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
              {projectsForHistory.map((p) => (
                <SelectItem key={p} value={p}>
                  {p}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={supervisor}
            onValueChange={(v) => reset(setSupervisor, v ?? "all")}
          >
            <SelectTrigger className="h-9 w-full rounded-xl sm:w-52">
              <SelectValue>
                {(value) => (value === "all" ? "All Supervisors" : value)}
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

          <p className="ml-auto text-sm text-muted-foreground">
            {filtered.length} records found
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="pl-5">Date</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Supervisor</TableHead>
              <TableHead className="text-center">Present</TableHead>
              <TableHead className="text-center">Absent</TableHead>
              <TableHead className="text-center">Half Day</TableHead>
              <TableHead className="pr-5 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageItems.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-12 text-center text-sm text-muted-foreground"
                >
                  No attendance records match your filters.
                </TableCell>
              </TableRow>
            ) : (
              pageItems.map((r) => (
                <TableRow
                  key={r.id}
                  className="border-border transition-colors hover:bg-accent/40"
                >
                  <TableCell className="pl-5 font-medium text-foreground">
                    {r.displayDate}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {r.project}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {r.supervisor}
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="inline-flex min-w-9 items-center justify-center rounded-lg bg-success/10 px-2 py-1 text-xs font-semibold text-success">
                      {r.present}
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="inline-flex min-w-9 items-center justify-center rounded-lg bg-destructive/10 px-2 py-1 text-xs font-semibold text-destructive">
                      {r.absent}
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="inline-flex min-w-9 items-center justify-center rounded-lg bg-warning/10 px-2 py-1 text-xs font-semibold text-warning">
                      {r.halfDay}
                    </span>
                  </TableCell>
                  <TableCell className="pr-5 text-right">
                    <button className="rounded-lg px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-accent">
                      View Report
                    </button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col items-center justify-between gap-3 border-t border-border p-4 sm:flex-row sm:px-5">
        <p className="text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-medium text-foreground">
            {filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}
          </span>{" "}
          to{" "}
          <span className="font-medium text-foreground">
            {Math.min(currentPage * PAGE_SIZE, filtered.length)}
          </span>{" "}
          of{" "}
          <span className="font-medium text-foreground">{filtered.length}</span>{" "}
          records
        </p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ChevronLeft className="size-4" />
            Prev
          </button>
          <span className="px-3 text-sm font-medium text-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
