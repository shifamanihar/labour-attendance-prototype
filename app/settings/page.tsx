import { DashboardShell } from "@/components/dashboard/shell"
import { SettingsPanels } from "@/components/settings/settings-panels"

export default function SettingsPage() {
  return (
    <DashboardShell
      title="Settings"
      subtitle="Configure your workspace and preferences"
    >
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Settings
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage company information, attendance rules and workspace preferences.
        </p>
      </div>

      <SettingsPanels />
    </DashboardShell>
  )
}
