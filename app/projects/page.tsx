import { Plus } from "lucide-react"
import { DashboardShell } from "@/components/dashboard/shell"
import { ProjectsGrid } from "@/components/projects/projects-grid"

export default function ProjectsPage() {
  return (
    <DashboardShell
      title="Projects"
      subtitle="Friday, 18 June 2026 · All sites"
    >
      {/* Page heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Active Projects
          </h2>
          <p className="text-sm text-muted-foreground">
            Monitor progress, workforce and budgets across every site.
          </p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90">
          <Plus className="size-4" />
          New Project
        </button>
      </div>

      <ProjectsGrid />
    </DashboardShell>
  )
}
