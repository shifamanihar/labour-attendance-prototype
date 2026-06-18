import { UserPlus } from "lucide-react"
import { DashboardShell } from "@/components/dashboard/shell"
import { UsersTable } from "@/components/users/users-table"

export default function UsersPage() {
  return (
    <DashboardShell
      title="User Management"
      subtitle="Friday, 18 June 2026 · All sites"
    >
      {/* Page heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            System Users
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage staff accounts, roles and access across the organisation.
          </p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90">
          <UserPlus className="size-4" />
          Add User
        </button>
      </div>

      <UsersTable />
    </DashboardShell>
  )
}
