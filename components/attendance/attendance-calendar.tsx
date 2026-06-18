"use client"

import { useMemo, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  attendanceStatusMeta,
  buildMonthCalendar,
  summarizeStatuses,
  type AttendanceStatus,
} from "@/lib/attendance-data"
import { labourList } from "@/lib/labour-data"
import { cn } from "@/lib/utils"

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

const legendOrder: AttendanceStatus[] = [
  "present",
  "absent",
  "half-day",
  "leave",
]

const activeWorkers = labourList.filter((w) => w.status !== "inactive")

export function AttendanceCalendar() {
  const [workerId, setWorkerId] = useState(activeWorkers[0].id)
  const [year, setYear] = useState(2026)
  const [month, setMonth] = useState(5) // June (0-indexed)

  const worker = useMemo(
    () => activeWorkers.find((w) => w.id === workerId) ?? activeWorkers[0],
    [workerId],
  )

  const days = useMemo(
    () => buildMonthCalendar(workerId, year, month),
    [workerId, year, month],
  )

  const summary = useMemo(() => {
    const statuses = days
      .filter((d) => d.status)
      .map((d) => d.status as AttendanceStatus)
    return summarizeStatuses(statuses)
  }, [days])

  const workingDays = summary.present + summary.absent + summary["half-day"] + summary.leave
  const attendanceRate =
    workingDays === 0
      ? 0
      : Math.round(
          ((summary.present + summary["half-day"] * 0.5) / workingDays) * 100,
        )

  function prevMonth() {
    if (month === 0) {
      setMonth(11)
      setYear((y) => y - 1)
    } else {
      setMonth((m) => m - 1)
    }
  }

  function nextMonth() {
    if (month === 11) {
      setMonth(0)
      setYear((y) => y + 1)
    } else {
      setMonth((m) => m + 1)
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="w-full max-w-xs space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">
            Select Worker
          </label>
          <Select value={workerId} onValueChange={(v) => setWorkerId(v ?? workerId)}>
            <SelectTrigger className="h-10 w-full rounded-xl">
              <SelectValue>
                {(value) => {
                  const w = activeWorkers.find((x) => x.id === value)
                  return w ? `${w.name} · ${w.id}` : value
                }}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {activeWorkers.map((w) => (
                <SelectItem key={w.id} value={w.id}>
                  {w.name} · {w.id}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={prevMonth}
            className="rounded-lg border border-border p-2 text-foreground transition-colors hover:bg-accent"
            aria-label="Previous month"
          >
            <ChevronLeft className="size-4" />
          </button>
          <span className="min-w-40 text-center text-sm font-semibold text-foreground">
            {monthNames[month]} {year}
          </span>
          <button
            onClick={nextMonth}
            className="rounded-lg border border-border p-2 text-foreground transition-colors hover:bg-accent"
            aria-label="Next month"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5 lg:col-span-2">
          <div className="mb-3 grid grid-cols-7 gap-1.5">
            {weekdays.map((d) => (
              <div
                key={d}
                className="py-1 text-center text-xs font-semibold uppercase tracking-wide text-muted-foreground"
              >
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {days.map((day) => {
              if (day.date === 0) {
                return <div key={day.iso} className="aspect-square" />
              }
              const meta = day.status
                ? attendanceStatusMeta[day.status]
                : null
              return (
                <div
                  key={day.iso}
                  className={cn(
                    "flex aspect-square flex-col items-center justify-center rounded-xl border text-sm transition-colors",
                    meta
                      ? cn(meta.cell, "border-transparent font-semibold")
                      : "border-border bg-background text-muted-foreground",
                  )}
                  title={meta ? meta.label : "No record / weekend"}
                >
                  <span>{day.date}</span>
                  {meta && (
                    <span
                      className={cn("mt-1 size-1.5 rounded-full", meta.dot)}
                    />
                  )}
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4">
            {legendOrder.map((s) => {
              const meta = attendanceStatusMeta[s]
              return (
                <div key={s} className="flex items-center gap-2">
                  <span className={cn("size-3 rounded-full", meta.dot)} />
                  <span className="text-xs font-medium text-muted-foreground">
                    {meta.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="text-sm font-semibold text-foreground">{worker.name}</p>
            <p className="text-xs text-muted-foreground">
              {worker.id} · {worker.category}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{worker.project}</p>

            <div className="mt-5 rounded-xl bg-primary/5 p-4 text-center">
              <p className="text-3xl font-semibold text-primary">
                {attendanceRate}%
              </p>
              <p className="text-xs text-muted-foreground">
                Attendance rate · {monthNames[month]}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {legendOrder.map((s) => {
              const meta = attendanceStatusMeta[s]
              return (
                <div
                  key={s}
                  className="rounded-2xl border border-border bg-card p-4 shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <span className={cn("size-2.5 rounded-full", meta.dot)} />
                    <span className="text-xs text-muted-foreground">
                      {meta.label}
                    </span>
                  </div>
                  <p className="mt-1 text-2xl font-semibold text-foreground">
                    {summary[s]}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
