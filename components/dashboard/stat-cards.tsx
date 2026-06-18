import {
  Users,
  UserCheck,
  UserX,
  HardHat,
  ArrowUpRight,
  ArrowDownRight,
  type LucideIcon,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { stats } from "@/lib/dashboard-data"
import { cn } from "@/lib/utils"

const icons: Record<string, LucideIcon> = {
  users: Users,
  userCheck: UserCheck,
  userX: UserX,
  hardHat: HardHat,
}

const accent: Record<string, string> = {
  total: "bg-primary/10 text-primary",
  present: "bg-success/10 text-success",
  absent: "bg-destructive/10 text-destructive",
  projects: "bg-warning/10 text-warning",
}

export function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = icons[stat.icon]
        const TrendIcon = stat.trend === "up" ? ArrowUpRight : ArrowDownRight
        return (
          <Card
            key={stat.key}
            className="gap-0 rounded-2xl border-border p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div
                className={cn(
                  "flex size-11 items-center justify-center rounded-xl",
                  accent[stat.key],
                )}
              >
                <Icon className="size-5" />
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
                  stat.trend === "up"
                    ? "bg-success/10 text-success"
                    : "bg-destructive/10 text-destructive",
                )}
              >
                <TrendIcon className="size-3.5" />
                {stat.delta}
              </span>
            </div>
            <p className="mt-4 text-sm font-medium text-muted-foreground">
              {stat.label}
            </p>
            <p className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
              {stat.value.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{stat.caption}</p>
          </Card>
        )
      })}
    </div>
  )
}
