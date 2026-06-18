import {
  MapPin,
  Building2,
  CalendarDays,
  Flag,
  UserCog,
  Users,
  Wallet,
  Eye,
  Pencil,
  FileBarChart,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import {
  getProjectStatusStyle,
  type Project,
} from "@/lib/projects-data"
import { cn } from "@/lib/utils"

export function ProjectCard({ project }: { project: Project }) {
  const status = getProjectStatusStyle(project.status)

  return (
    <Card className="group gap-0 overflow-hidden rounded-2xl border-border p-0 shadow-sm transition-shadow hover:shadow-md">
      {/* Image */}
      <div className="relative h-44 w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image || "/placeholder.svg"}
          alt={`${project.name} construction site`}
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={cn(
            "absolute right-3 top-3 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium backdrop-blur-sm",
            status.className,
          )}
        >
          {status.label}
        </span>
        <span className="absolute left-3 top-3 inline-flex items-center rounded-lg bg-card/90 px-2 py-1 font-mono text-[11px] font-medium text-muted-foreground backdrop-blur-sm">
          {project.id}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold tracking-tight text-foreground">
          {project.name}
        </h3>
        <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Building2 className="size-3.5" />
          {project.client}
        </p>

        {/* Meta grid */}
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          <Meta icon={MapPin} label="Location" value={project.location} />
          <Meta icon={Flag} label="Type" value={project.type} />
          <Meta icon={CalendarDays} label="Start" value={project.startDate} />
          <Meta icon={CalendarDays} label="Completion" value={project.completion} />
          <Meta icon={UserCog} label="Supervisor" value={project.supervisor} />
          <Meta
            icon={Users}
            label="Workers"
            value={`${project.workers} assigned`}
          />
        </div>

        {/* Progress */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-muted-foreground">Progress</span>
            <span className="font-semibold text-foreground">
              {project.progress}%
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={cn("h-full rounded-full transition-all", status.bar)}
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>

        {/* Budget */}
        <div className="mt-4 flex items-center justify-between rounded-xl bg-secondary/60 px-3 py-2.5">
          <span className="flex items-center gap-2 text-sm text-muted-foreground">
            <Wallet className="size-4" />
            Project Budget
          </span>
          <span className="text-sm font-semibold text-foreground">
            {project.budget}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2">
          <button className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90">
            <Eye className="size-4" />
            View
          </button>
          <button className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
            <Pencil className="size-4" />
            Edit
          </button>
          <button
            className="inline-flex items-center justify-center rounded-xl border border-border bg-card p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
            aria-label={`Reports for ${project.name}`}
          >
            <FileBarChart className="size-4" />
          </button>
        </div>
      </div>
    </Card>
  )
}

function Meta({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin
  label: string
  value: string
}) {
  return (
    <div className="min-w-0">
      <p className="flex items-center gap-1 text-xs text-muted-foreground">
        <Icon className="size-3" />
        {label}
      </p>
      <p className="mt-0.5 truncate text-sm font-medium text-foreground">
        {value}
      </p>
    </div>
  )
}
