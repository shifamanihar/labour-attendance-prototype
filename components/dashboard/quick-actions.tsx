import { CalendarCheck, UserPlus, FileText, ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const actions = [
  {
    label: "Mark Attendance",
    description: "Log today's check-ins",
    icon: CalendarCheck,
    primary: true,
  },
  {
    label: "Add Labour",
    description: "Register a new worker",
    icon: UserPlus,
    primary: false,
  },
  {
    label: "Generate Report",
    description: "Export attendance data",
    icon: FileText,
    primary: false,
  },
]

export function QuickActions() {
  return (
    <Card className="rounded-2xl border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <button
              key={action.label}
              className={
                action.primary
                  ? "group flex w-full items-center gap-3 rounded-xl bg-primary p-4 text-left text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90"
                  : "group flex w-full items-center gap-3 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:bg-accent"
              }
            >
              <span
                className={
                  action.primary
                    ? "flex size-10 items-center justify-center rounded-lg bg-primary-foreground/15"
                    : "flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary"
                }
              >
                <Icon className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold">
                  {action.label}
                </span>
                <span
                  className={
                    action.primary
                      ? "block text-xs text-primary-foreground/80"
                      : "block text-xs text-muted-foreground"
                  }
                >
                  {action.description}
                </span>
              </span>
              <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          )
        })}
      </CardContent>
    </Card>
  )
}
