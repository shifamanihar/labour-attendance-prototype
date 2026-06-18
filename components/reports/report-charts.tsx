"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  attendanceTrend,
  categoryAttendance,
  projectAttendance,
} from "@/lib/reports-data"

const trendConfig = {
  present: { label: "Present %", color: "var(--chart-1)" },
  absent: { label: "Absent %", color: "var(--chart-5)" },
} satisfies ChartConfig

export function AttendanceTrendChart() {
  return (
    <Card className="rounded-2xl border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold">Attendance Trend</CardTitle>
        <p className="mt-1 text-sm text-muted-foreground">
          Present vs absent rate over the last four weeks
        </p>
      </CardHeader>
      <CardContent>
        <ChartContainer config={trendConfig} className="h-[280px] w-full">
          <AreaChart data={attendanceTrend} margin={{ left: 4, right: 4 }}>
            <defs>
              <linearGradient id="fillPresent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-present)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--color-present)" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} width={36} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Area
              dataKey="present"
              type="monotone"
              stroke="var(--color-present)"
              fill="url(#fillPresent)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

const projectConfig = {
  rate: { label: "Attendance %", color: "var(--chart-2)" },
} satisfies ChartConfig

export function ProjectAttendanceChart() {
  return (
    <Card className="rounded-2xl border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Project-wise Attendance
        </CardTitle>
        <p className="mt-1 text-sm text-muted-foreground">
          Average attendance rate per active project
        </p>
      </CardHeader>
      <CardContent>
        <ChartContainer config={projectConfig} className="h-[300px] w-full">
          <BarChart data={projectAttendance} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid horizontal={false} strokeDasharray="3 3" />
            <XAxis type="number" tickLine={false} axisLine={false} domain={[0, 100]} />
            <YAxis
              type="category"
              dataKey="project"
              tickLine={false}
              axisLine={false}
              width={120}
              tick={{ fontSize: 12 }}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="rate" fill="var(--color-rate)" radius={6} barSize={20} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

const categoryConfig = {
  value: { label: "Workers" },
  Mason: { label: "Mason", color: "var(--chart-1)" },
  Electrician: { label: "Electrician", color: "var(--chart-2)" },
  Carpenter: { label: "Carpenter", color: "var(--chart-3)" },
  Welder: { label: "Welder", color: "var(--chart-4)" },
  Helper: { label: "Helper", color: "var(--chart-5)" },
} satisfies ChartConfig

export function CategoryAttendanceChart() {
  return (
    <Card className="rounded-2xl border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Category-wise Attendance
        </CardTitle>
        <p className="mt-1 text-sm text-muted-foreground">
          Present workers grouped by trade
        </p>
      </CardHeader>
      <CardContent className="flex items-center justify-center">
        <ChartContainer config={categoryConfig} className="h-[300px] w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={categoryAttendance}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              strokeWidth={4}
            >
              {categoryAttendance.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Pie>
            <ChartLegend content={<ChartLegendContent nameKey="name" />} />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
