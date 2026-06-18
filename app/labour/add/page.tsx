import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { DashboardShell } from "@/components/dashboard/shell"
import { AddLabourForm } from "@/components/labour/add-labour-form"

export default function AddLabourPage() {
  return (
    <DashboardShell
      title="Labour Management"
      subtitle="Register a new worker to your workforce"
    >
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-foreground">
          Dashboard
        </Link>
        <ChevronRight className="size-4" />
        <Link href="/labour" className="transition-colors hover:text-foreground">
          Labour Management
        </Link>
        <ChevronRight className="size-4" />
        <span className="font-medium text-foreground">Add Labour</span>
      </nav>

      {/* Page heading */}
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Add New Labour
        </h2>
        <p className="text-sm text-muted-foreground">
          Fill in the worker&apos;s personal and employment details to create a record.
        </p>
      </div>

      <AddLabourForm />
    </DashboardShell>
  )
}
