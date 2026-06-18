"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  Search,
  Plus,
  Upload,
  Download,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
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
  categories,
  getInitials,
  getStatusStyle,
  labourList,
  projects,
} from "@/lib/labour-data"
import { cn } from "@/lib/utils"

const PAGE_SIZE = 8

export function LabourTable() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [project, setProject] = useState("all")
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    return labourList.filter((l) => {
      const matchesQuery =
        l.name.toLowerCase().includes(query.toLowerCase()) ||
        l.id.toLowerCase().includes(query.toLowerCase()) ||
        l.phone.includes(query)
      const matchesCategory = category === "all" || l.category === category
      const matchesProject = project === "all" || l.project === project
      return matchesQuery && matchesCategory && matchesProject
    })
  }, [query, category, project])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )

  function handleSearch(value: string) {
    setQuery(value)
    setPage(1)
  }

  function handleCategory(value: string | null) {
    setCategory(value ?? "all")
    setPage(1)
  }

  function handleProject(value: string | null) {
    setProject(value ?? "all")
    setPage(1)
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 border-b border-border p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search by name, ID or phone..."
              className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
            />
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
              <Upload className="size-4" />
              Import Excel
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
              <Download className="size-4" />
              Export Excel
            </button>
            <Link
              href="/labour/add"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90"
            >
              <Plus className="size-4" />
              Add Labour
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <Select value={category} onValueChange={handleCategory}>
            <SelectTrigger className="h-9 w-full rounded-xl sm:w-48">
              <SelectValue>
                {(value) => (value === "all" ? "All Categories" : value)}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={project} onValueChange={handleProject}>
            <SelectTrigger className="h-9 w-full rounded-xl sm:w-52">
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

          <p className="ml-auto text-sm text-muted-foreground">
            {filtered.length} labour found
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="pl-5">Photo</TableHead>
              <TableHead>Labour ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="pr-5 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageItems.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="py-12 text-center text-sm text-muted-foreground"
                >
                  No labour matches your filters.
                </TableCell>
              </TableRow>
            ) : (
              pageItems.map((l) => {
                const style = getStatusStyle(l.status)
                return (
                  <TableRow
                    key={l.id}
                    className="border-border transition-colors hover:bg-accent/40"
                  >
                    <TableCell className="pl-5">
                      <Avatar className="size-9">
                        <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                          {getInitials(l.name)}
                        </AvatarFallback>
                      </Avatar>
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {l.id}
                    </TableCell>
                    <TableCell className="font-medium text-foreground">
                      {l.name}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {l.phone}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {l.project}
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-lg bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                        {l.category}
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
                        <Link
                          href={`/labour/${l.id}`}
                          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                          aria-label={`View ${l.name}`}
                        >
                          <Eye className="size-4" />
                        </Link>
                        <button
                          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                          aria-label={`Edit ${l.name}`}
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                          aria-label={`Delete ${l.name}`}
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
          of <span className="font-medium text-foreground">{filtered.length}</span>{" "}
          entries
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
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={cn(
                "size-9 rounded-lg text-sm font-medium transition-colors",
                p === currentPage
                  ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                  : "text-foreground hover:bg-accent",
              )}
              aria-current={p === currentPage ? "page" : undefined}
            >
              {p}
            </button>
          ))}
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
