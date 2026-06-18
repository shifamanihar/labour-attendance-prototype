import { FileText, Download } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { recentReports } from "@/lib/reports-data"

export function RecentReports() {
  return (
    <Card className="rounded-2xl border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold">Recent Reports</CardTitle>
        <p className="mt-1 text-sm text-muted-foreground">
          Recently generated documents ready to download
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {recentReports.map((report) => (
          <div
            key={report.name}
            className="flex items-center gap-3 rounded-xl border border-border p-4 transition-colors hover:bg-accent/40"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FileText className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {report.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {report.type} · {report.site} · {report.size}
              </p>
            </div>
            <button
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              aria-label={`Download ${report.name}`}
            >
              <Download className="size-4" />
            </button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
