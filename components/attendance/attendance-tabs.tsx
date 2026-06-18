"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CalendarDays, History, CalendarRange } from "lucide-react"
import { cn } from "@/lib/utils"

const tabs = [
  { label: "Daily Attendance", href: "/attendance", icon: CalendarDays },
  { label: "History", href: "/attendance/history", icon: History },
  { label: "Monthly Calendar", href: "/attendance/calendar", icon: CalendarRange },
]

export function AttendanceTabs() {
  const pathname = usePathname()

  return (
    <div className="flex flex-wrap items-center gap-1 rounded-2xl border border-border bg-card p-1.5 shadow-sm">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive =
          tab.href === "/attendance"
            ? pathname === "/attendance"
            : pathname.startsWith(tab.href)
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon className="size-4" />
            {tab.label}
          </Link>
        )
      })}
    </div>
  )
}
