"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Menu,
  Search,
  Bell,
  CalendarCheck,
  Wallet,
  UserPlus,
  HardHat,
  User,
  Settings,
  LifeBuoy,
  LogOut,
  type LucideIcon,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { currentUser } from "@/lib/profile-data"
import {
  notifications,
  type NotificationType,
} from "@/lib/notifications-data"
import { cn } from "@/lib/utils"

const notificationIcons: Record<NotificationType, LucideIcon> = {
  attendance: CalendarCheck,
  payroll: Wallet,
  worker: UserPlus,
  project: HardHat,
}

const notificationAccent: Record<NotificationType, string> = {
  attendance: "bg-success/10 text-success",
  payroll: "bg-primary/10 text-primary",
  worker: "bg-warning/10 text-warning",
  project: "bg-accent text-accent-foreground",
}

export function Topbar({
  onMenuClick,
  title = "Dashboard",
  subtitle = "Friday, 18 June 2026 · All sites",
}: {
  onMenuClick: () => void
  title?: string
  subtitle?: string
}) {
  const router = useRouter()
  const unreadCount = notifications.filter((n) => n.unread).length

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-card/80 px-4 backdrop-blur-md sm:px-6">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-muted-foreground hover:bg-accent lg:hidden"
        aria-label="Open navigation"
      >
        <Menu className="size-5" />
      </button>

      <div className="hidden flex-col sm:flex">
        <h1 className="text-base font-semibold leading-tight text-foreground">
          {title}
        </h1>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>

      <div className="relative ml-auto hidden max-w-xs flex-1 items-center md:flex">
        <Search className="absolute left-3 size-4 text-muted-foreground" />
        <input
          type="search"
          placeholder="Search labour, projects..."
          className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
        />
      </div>

      {/* Notifications */}
      <DropdownMenu>
        <DropdownMenuTrigger
          className="relative ml-auto rounded-xl p-2.5 text-muted-foreground outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40 md:ml-0"
          aria-label={`Notifications, ${unreadCount} unread`}
        >
          <Bell className="size-5" />
          {unreadCount > 0 && (
            <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-semibold text-white ring-2 ring-card">
              {unreadCount}
            </span>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-80 p-0">
          <div className="flex items-center justify-between px-4 py-3">
            <p className="text-sm font-semibold text-foreground">
              Notifications
            </p>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              {unreadCount} new
            </span>
          </div>
          <DropdownMenuSeparator className="my-0" />
          <div className="max-h-80 overflow-y-auto">
            {notifications.map((n) => {
              const Icon = notificationIcons[n.type]
              return (
                <div
                  key={n.id}
                  className={cn(
                    "flex items-start gap-3 px-4 py-3 transition-colors hover:bg-accent/60",
                    n.unread && "bg-primary/[0.03]",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-xl",
                      notificationAccent[n.type],
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium leading-snug text-foreground">
                      {n.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                      {n.detail}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {n.time}
                    </p>
                  </div>
                  {n.unread && (
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
                  )}
                </div>
              )
            })}
          </div>
          <DropdownMenuSeparator className="my-0" />
          <Link
            href="#"
            className="block px-4 py-3 text-center text-sm font-medium text-primary transition-colors hover:bg-accent/60"
          >
            View all notifications
          </Link>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Profile */}
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-2.5 rounded-xl p-1 pr-2 outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40">
          <Avatar className="size-9">
            <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
            <AvatarFallback className="bg-primary text-primary-foreground">
              {currentUser.initials}
            </AvatarFallback>
          </Avatar>
          <div className="hidden text-left leading-tight sm:block">
            <p className="text-sm font-medium text-foreground">
              {currentUser.name}
            </p>
            <p className="text-xs text-muted-foreground">{currentUser.role}</p>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            <p className="text-sm font-semibold text-foreground">
              {currentUser.name}
            </p>
            <p className="text-xs font-normal text-muted-foreground">
              {currentUser.email}
            </p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem render={<Link href="/profile" />}>
            <User className="size-4" />
            My Profile
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/settings" />}>
            <Settings className="size-4" />
            Workspace settings
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/help" />}>
            <LifeBuoy className="size-4" />
            Help &amp; Support
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onClick={() => router.push("/login")}
          >
            <LogOut className="size-4" />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
