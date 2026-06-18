import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { recentActivity, type ActivityStatus } from "@/lib/dashboard-data"
import { cn } from "@/lib/utils"

const statusStyles: Record<ActivityStatus, string> = {
  present: "bg-success/10 text-success",
  absent: "bg-destructive/10 text-destructive",
  late: "bg-warning/10 text-warning",
}

const statusLabel: Record<ActivityStatus, string> = {
  present: "Present",
  absent: "Absent",
  late: "Late",
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
}

export function RecentActivity() {
  return (
    <Card className="rounded-2xl border-border shadow-sm">
      <CardHeader className="flex-row items-center justify-between gap-2">
        <CardTitle className="text-base font-semibold">
          Recent Attendance Activity
        </CardTitle>
        <button className="text-sm font-medium text-primary hover:underline">
          View all
        </button>
      </CardHeader>
      <CardContent className="px-2">
        <ul className="divide-y divide-border">
          {recentActivity.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 px-3 py-3 transition-colors hover:bg-accent/60"
            >
              <Avatar className="size-10">
                <AvatarFallback className="bg-secondary text-sm font-medium text-secondary-foreground">
                  {initials(item.name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {item.name}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {item.role} · {item.project}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-xs font-medium",
                    statusStyles[item.status],
                  )}
                >
                  {statusLabel[item.status]}
                </span>
                <span className="text-xs text-muted-foreground">
                  {item.time}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
