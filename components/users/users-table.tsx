"use client"

import { useMemo, useState } from "react"
import { Search, UserPlus, Download, Eye, Pencil, Trash2 } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
  departments,
  getUserStatusStyle,
  userList,
} from "@/lib/users-data"
import { getInitials } from "@/lib/labour-data"
import { cn } from "@/lib/utils"

export function UsersTable() {
  const [query, setQuery] = useState("")
  const [department, setDepartment] = useState("all")

  const filtered = useMemo(() => {
    return userList.filter((u) => {
      const matchesQuery =
        u.name.toLowerCase().includes(query.toLowerCase()) ||
        u.id.toLowerCase().includes(query.toLowerCase()) ||
        u.email.toLowerCase().includes(query.toLowerCase()) ||
        u.role.toLowerCase().includes(query.toLowerCase())
      const matchesDept = department === "all" || u.department === department
      return matchesQuery && matchesDept
    })
  }, [query, department])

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
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, ID, role or email..."
              className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
              <Download className="size-4" />
              Export
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90">
              <UserPlus className="size-4" />
              Add User
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <Select
            value={department}
            onValueChange={(v) => setDepartment(v ?? "all")}
          >
            <SelectTrigger className="h-9 w-full rounded-xl sm:w-56">
              <SelectValue>
                {(value) => (value === "all" ? "All Departments" : value)}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="ml-auto text-sm text-muted-foreground">
            {filtered.length} users found
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="pl-5">Photo</TableHead>
              <TableHead>Employee ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="pr-5 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={9}
                  className="py-12 text-center text-sm text-muted-foreground"
                >
                  No users match your filters.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((u) => {
                const style = getUserStatusStyle(u.status)
                return (
                  <TableRow
                    key={u.id}
                    className="border-border transition-colors hover:bg-accent/40"
                  >
                    <TableCell className="pl-5">
                      <Avatar className="size-9">
                        <AvatarImage src={u.avatar} alt={u.name} />
                        <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                          {getInitials(u.name)}
                        </AvatarFallback>
                      </Avatar>
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {u.id}
                    </TableCell>
                    <TableCell className="font-medium text-foreground">
                      {u.name}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {u.role}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {u.phone}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {u.email}
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-lg bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                        {u.department}
                      </span>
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
                      <div className="flex items-center justify-end gap-1">
                        <button
                          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                          aria-label={`View ${u.name}`}
                        >
                          <Eye className="size-4" />
                        </button>
                        <button
                          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                          aria-label={`Edit ${u.name}`}
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                          aria-label={`Remove ${u.name}`}
                        >
                          <Trash2 className="size-4" />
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
    </div>
  )
}
