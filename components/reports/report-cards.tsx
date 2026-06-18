import {
  CalendarDays,
  CalendarRange,
  CalendarCheck2,
  Wallet,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { reportSummary } from "@/lib/reports-data"

const icons: Record<string, LucideIcon> = {
  calendar: CalendarDays,
  week: CalendarRange,
  month: CalendarCheck2,
  salary: Wallet,
}

export function ReportCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {reportSummary.map((item) => {
        const Icon = icons[item.icon]
        return (
          <Card
            key={item.key}
            className="gap-0 rounded-2xl border-border p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
                <ArrowUpRight className="size-3.5" />
                {item.delta}
              </span>
            </div>
            <p className="mt-4 text-sm font-medium text-muted-foreground">
              {item.label}
            </p>
            <p className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
              {item.value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{item.sub}</p>
          </Card>
        )
      })}
    </div>
  )
}
