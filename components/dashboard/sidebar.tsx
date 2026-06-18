"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  HardHat,
  FileBarChart,
  Wallet,
  UserCog,
  Settings,
  HelpCircle,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Labour Management", icon: Users, href: "/labour" },
  { label: "Attendance", icon: CalendarCheck, href: "/attendance" },
  { label: "Projects", icon: HardHat, href: "/projects" },
  { label: "Reports", icon: FileBarChart, href: "/reports" },
  { label: "Payroll", icon: Wallet, href: "/payroll" },
  { label: "Users", icon: UserCog, href: "/users" },
  { label: "Settings", icon: Settings, href: "/settings" },
]

export function Sidebar({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-foreground/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-sidebar-border bg-sidebar transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between gap-2 px-5">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <HardHat className="size-5" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-sidebar-foreground">
                SiteForce
              </p>
              <p className="text-xs text-muted-foreground">Labour Suite</p>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-sidebar-accent lg:hidden"
            aria-label="Close navigation"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Menu
          </p>
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href)
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                    : "text-sidebar-foreground hover:translate-x-0.5 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon
                  className={cn(
                    "size-5 shrink-0 transition-transform duration-200",
                    !isActive && "group-hover:scale-110",
                  )}
                />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <Link
            href="/help"
            onClick={onClose}
            className={cn(
              "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
              pathname.startsWith("/help")
                ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                : "text-sidebar-foreground hover:translate-x-0.5 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            )}
          >
            <HelpCircle className="size-5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
            Help &amp; Support
          </Link>
          <div className="mt-3 rounded-xl bg-accent p-4">
            <p className="text-sm font-semibold text-accent-foreground">
              Pro Workspace
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Unlimited sites and biometric sync.
            </p>
            <button className="mt-3 w-full rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90">
              Upgrade plan
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
