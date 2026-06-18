export type PaymentStatus = "paid" | "pending" | "processing"

export type PayrollRow = {
  id: string
  name: string
  category: string
  presentDays: number
  dailyWage: number
  overtime: number
  advance: number
}

export const payrollRows: PayrollRow[] = [
  { id: "LB-1042", name: "Rajesh Kumar", category: "Mason", presentDays: 24, dailyWage: 750, overtime: 1800, advance: 2000 },
  { id: "LB-1043", name: "Miguel Santos", category: "Electrician", presentDays: 26, dailyWage: 900, overtime: 2400, advance: 0 },
  { id: "LB-1044", name: "Aarav Sharma", category: "Welder", presentDays: 22, dailyWage: 820, overtime: 1200, advance: 3000 },
  { id: "LB-1045", name: "David Okoye", category: "Foreman", presentDays: 26, dailyWage: 1100, overtime: 3000, advance: 0 },
  { id: "LB-1046", name: "Wei Chen", category: "Carpenter", presentDays: 25, dailyWage: 780, overtime: 1500, advance: 1500 },
  { id: "LB-1047", name: "Fatima Noor", category: "Site Engineer", presentDays: 26, dailyWage: 1400, overtime: 0, advance: 0 },
  { id: "LB-1048", name: "Sunil Verma", category: "Plumber", presentDays: 20, dailyWage: 760, overtime: 900, advance: 2500 },
  { id: "LB-1049", name: "Carlos Mendez", category: "Mason", presentDays: 23, dailyWage: 750, overtime: 1350, advance: 1000 },
  { id: "LB-1050", name: "Imran Sheikh", category: "Helper", presentDays: 25, dailyWage: 560, overtime: 800, advance: 0 },
  { id: "LB-1051", name: "Anita Desai", category: "Site Engineer", presentDays: 24, dailyWage: 1400, overtime: 600, advance: 4000 },
  { id: "LB-1052", name: "John Mensah", category: "Electrician", presentDays: 26, dailyWage: 900, overtime: 1800, advance: 0 },
  { id: "LB-1053", name: "Pooja Iyer", category: "Helper", presentDays: 21, dailyWage: 560, overtime: 0, advance: 1200 },
]

// Deterministic status assignment for prototype.
const statusByIndex: PaymentStatus[] = [
  "paid", "paid", "pending", "paid", "processing",
  "paid", "pending", "paid", "paid", "processing",
  "pending", "paid",
]
export function getPaymentStatus(index: number): PaymentStatus {
  return statusByIndex[index % statusByIndex.length]
}

export function netSalary(row: PayrollRow) {
  return row.presentDays * row.dailyWage + row.overtime - row.advance
}

export const statusStyles: Record<PaymentStatus, { label: string; className: string }> = {
  paid: {
    label: "Paid",
    className: "bg-success/10 text-success ring-1 ring-inset ring-success/20",
  },
  pending: {
    label: "Pending",
    className: "bg-warning/10 text-warning ring-1 ring-inset ring-warning/25",
  },
  processing: {
    label: "Processing",
    className: "bg-primary/10 text-primary ring-1 ring-inset ring-primary/20",
  },
}

export function formatINR(value: number) {
  return "₹" + value.toLocaleString("en-IN")
}
