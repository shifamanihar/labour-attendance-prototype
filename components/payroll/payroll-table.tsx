"use client"

import { useMemo, useState } from "react"
import { Search, FileText } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getInitials } from "@/lib/labour-data"
import {
  formatINR,
  getPaymentStatus,
  netSalary,
  payrollRows,
  statusStyles,
} from "@/lib/payroll-data"
import { cn } from "@/lib/utils"

export function PayrollTable() {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("all")

  const rows = useMemo(() => {
    return payrollRows
      .map((row, index) => ({ ...row, status: getPaymentStatus(index) }))
      .filter((row) => {
        const matchesQuery =
          row.name.toLowerCase().includes(query.toLowerCase()) ||
          row.id.toLowerCase().includes(query.toLowerCase())
        const matchesStatus = status === "all" || row.status === status
        return matchesQuery && matchesStatus
      })
  }, [query, status])

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search worker by name or ID..."
            className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
          />
        </div>
        <Select value={status} onValueChange={(v) => setStatus(v ?? "all")}>
          <SelectTrigger className="h-9 w-full rounded-xl sm:w-44">
            <SelectValue>
              {(value) =>
                value === "all"
                  ? "All Statuses"
                  : value === "paid"
                    ? "Paid"
                    : value === "pending"
                      ? "Pending"
                      : "Processing"
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="pl-5">Worker Name</TableHead>
              <TableHead className="text-center">Present Days</TableHead>
              <TableHead className="text-right">Daily Wage</TableHead>
              <TableHead className="text-right">Overtime</TableHead>
              <TableHead className="text-right">Advance</TableHead>
              <TableHead className="text-right">Net Salary</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="pr-5 text-right">Payslip</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="py-12 text-center text-sm text-muted-foreground">
                  No workers match your filters.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) => {
                const style = statusStyles[row.status]
                return (
                  <TableRow
                    key={row.id}
                    className="border-border transition-colors hover:bg-accent/40"
                  >
                    <TableCell className="pl-5">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-9">
                          <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                            {getInitials(row.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{row.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {row.id} · {row.category}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-muted-foreground">
                      {row.presentDays}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {formatINR(row.dailyWage)}
                    </TableCell>
                    <TableCell className="text-right text-success">
                      +{formatINR(row.overtime)}
                    </TableCell>
                    <TableCell className="text-right text-destructive">
                      −{formatINR(row.advance)}
                    </TableCell>
                    <TableCell className="text-right font-semibold text-foreground">
                      {formatINR(netSalary(row))}
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
                          style.className,
                        )}
                      >
                        {style.label}
                      </span>
                    </TableCell>
                    <TableCell className="pr-5">
                      <div className="flex justify-end">
                        <button
                          className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
                          aria-label={`View payslip for ${row.name}`}
                        >
                          <FileText className="size-3.5" />
                          View Payslip
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-border p-4 sm:px-5">
        <p className="text-sm text-muted-foreground">
          {rows.length} workers in this payroll cycle
        </p>
      </div>
    </div>
  )
}
