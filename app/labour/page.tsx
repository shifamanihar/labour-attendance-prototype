import Link from "next/link"
import { Plus } from "lucide-react"
import { DashboardShell } from "@/components/dashboard/shell"
import { LabourTable } from "@/components/labour/labour-table"

export default function LabourPage() {
  return (
    <DashboardShell
      title="Labour Management"
      subtitle="Friday, 18 June 2026 · All sites"
    >
      {/* Page heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Labour Directory
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage your workforce records, categories and site assignments.
          </p>
        </div>
        <Link
          href="/labour/add"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90"
        >
          <Plus className="size-4" />
          Add Labour
        </Link>
      </div>

      <LabourTable />
    </DashboardShell>
  )
}
