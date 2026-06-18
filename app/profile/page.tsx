import {
  Mail,
  Phone,
  MapPin,
  Building2,
  BadgeCheck,
  CalendarDays,
  Briefcase,
  ShieldCheck,
  User,
  Pencil,
  Check,
  Wallet,
  HardHat,
  UserPlus,
  FileBarChart,
  type LucideIcon,
} from "lucide-react"
import { DashboardShell } from "@/components/dashboard/shell"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  currentUser,
  profilePermissions,
  profileActivities,
  type ProfileActivity,
} from "@/lib/profile-data"
import { cn } from "@/lib/utils"

const activityIcons: Record<ProfileActivity["icon"], LucideIcon> = {
  check: Check,
  wallet: Wallet,
  user: UserPlus,
  project: HardHat,
  report: FileBarChart,
}

function SectionCard({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: LucideIcon
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <Card className="gap-0 rounded-2xl border-border p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-3 border-b border-border pb-4">
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
        <div>
          <h3 className="text-base font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      {children}
    </Card>
  )
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  )
}

export default function ProfilePage() {
  return (
    <DashboardShell
      title="My Profile"
      subtitle="Account overview and access details"
    >
      {/* Profile header */}
      <Card className="gap-0 overflow-hidden rounded-2xl border-border p-0 shadow-sm">
        <div className="h-28 w-full bg-primary" />
        <div className="flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <Avatar className="-mt-12 size-24 ring-4 ring-card">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback className="bg-primary text-2xl text-primary-foreground">
                {currentUser.initials}
              </AvatarFallback>
            </Avatar>
            <div className="pb-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {currentUser.name}
                </h2>
                <BadgeCheck className="size-5 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">
                {currentUser.role} · {currentUser.company}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-3.5" />
                {currentUser.location}
              </p>
            </div>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90">
            <Pencil className="size-4" />
            Edit Profile
          </button>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-2">
          <SectionCard
            icon={User}
            title="Personal Information"
            description="Identity details on record."
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <InfoRow icon={User} label="Full Name" value={currentUser.name} />
              <InfoRow
                icon={BadgeCheck}
                label="Employee ID"
                value={currentUser.employeeId}
              />
              <InfoRow icon={User} label="Gender" value={currentUser.gender} />
              <InfoRow
                icon={Briefcase}
                label="Department"
                value={currentUser.department}
              />
            </div>
          </SectionCard>

          <SectionCard
            icon={Mail}
            title="Contact Information"
            description="How to reach this account holder."
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <InfoRow icon={Mail} label="Email" value={currentUser.email} />
              <InfoRow icon={Phone} label="Phone" value={currentUser.phone} />
              <InfoRow
                icon={MapPin}
                label="Location"
                value={currentUser.location}
              />
            </div>
          </SectionCard>

          <SectionCard
            icon={Building2}
            title="Company Information"
            description="Organisation and role details."
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <InfoRow
                icon={Building2}
                label="Company"
                value={currentUser.company}
              />
              <InfoRow icon={Briefcase} label="Role" value={currentUser.role} />
              <InfoRow
                icon={CalendarDays}
                label="Joined"
                value={currentUser.joined}
              />
              <InfoRow
                icon={BadgeCheck}
                label="Experience"
                value={currentUser.experience}
              />
            </div>
          </SectionCard>

          <SectionCard
            icon={CalendarDays}
            title="Recent Activities"
            description="Latest actions performed in the system."
          >
            <ol className="space-y-1">
              {profileActivities.map((a) => {
                const Icon = activityIcons[a.icon]
                return (
                  <li
                    key={a.id}
                    className="flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-accent/50"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {a.action}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {a.detail}
                      </p>
                    </div>
                    <span className="whitespace-nowrap text-xs text-muted-foreground">
                      {a.time}
                    </span>
                  </li>
                )
              })}
            </ol>
          </SectionCard>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <SectionCard
            icon={ShieldCheck}
            title="Permissions"
            description="Access granted to this role."
          >
            <ul className="space-y-2.5">
              {profilePermissions.map((p) => (
                <li key={p.label} className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-full",
                      p.granted
                        ? "bg-success/15 text-success"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    <Check className="size-3" />
                  </span>
                  <span className="text-sm text-foreground">{p.label}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard
            icon={ShieldCheck}
            title="Security Settings"
            description="Protect your account."
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-border p-4">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Two-factor authentication
                  </p>
                  <p className="text-xs text-muted-foreground">Enabled</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success ring-1 ring-inset ring-success/20">
                  <Check className="size-3" />
                  Active
                </span>
              </div>
              <button className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent">
                Change Password
              </button>
              <button className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent">
                Manage Devices
              </button>
              <p className="text-center text-xs text-muted-foreground">
                Last sign in: 18 June 2026, 08:14 AM · Ankleshwar
              </p>
            </div>
          </SectionCard>
        </div>
      </div>
    </DashboardShell>
  )
}
