"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Upload, User, Briefcase, RotateCcw, Save, X } from "lucide-react"
import { Card } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { categories, projects } from "@/lib/labour-data"

const inputClass =
  "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string
  htmlFor?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="ml-0.5 text-destructive">*</span>}
      </label>
      {children}
    </div>
  )
}

export function AddLabourForm() {
  const router = useRouter()
  const fileRef = useRef<HTMLInputElement>(null)
  const [photo, setPhoto] = useState<string | null>(null)

  function onPhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) setPhoto(URL.createObjectURL(file))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Prototype only — no backend.
    router.push("/labour")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Information */}
      <Card className="gap-0 rounded-2xl border-border p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3 border-b border-border pb-4">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <User className="size-5" />
          </span>
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Personal Information
            </h3>
            <p className="text-sm text-muted-foreground">
              Basic identity and contact details of the worker.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Photo upload */}
          <div className="lg:col-span-1">
            <Field label="Worker Photo">
              <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border bg-secondary/50 p-6">
                <div className="flex size-24 items-center justify-center overflow-hidden rounded-full bg-muted">
                  {photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photo} alt="Worker preview" className="size-full object-cover" />
                  ) : (
                    <User className="size-10 text-muted-foreground" />
                  )}
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={onPhotoChange}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                >
                  <Upload className="size-4" />
                  Upload Photo
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  JPG or PNG, up to 2MB.
                </p>
              </div>
            </Field>
          </div>

          {/* Personal fields */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-2">
            <Field label="Worker ID" htmlFor="workerId" required>
              <input id="workerId" defaultValue="LB-1066" className={inputClass} />
            </Field>
            <Field label="Full Name" htmlFor="fullName" required>
              <input id="fullName" placeholder="e.g. Rajesh Kumar" className={inputClass} />
            </Field>
            <Field label="Mobile Number" htmlFor="mobile" required>
              <input id="mobile" type="tel" placeholder="+91 98765 43210" className={inputClass} />
            </Field>
            <Field label="Aadhaar Number" htmlFor="aadhaar">
              <input id="aadhaar" placeholder="XXXX XXXX XXXX" className={inputClass} />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Address" htmlFor="address">
                <textarea
                  id="address"
                  rows={3}
                  placeholder="Residential address"
                  className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
                />
              </Field>
            </div>
          </div>
        </div>
      </Card>

      {/* Employment Details */}
      <Card className="gap-0 rounded-2xl border-border p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3 border-b border-border pb-4">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Briefcase className="size-5" />
          </span>
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Employment Details
            </h3>
            <p className="text-sm text-muted-foreground">
              Project assignment, role and compensation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Project" required>
            <Select defaultValue={projects[0]}>
              <SelectTrigger className="h-11 w-full rounded-xl">
                <SelectValue placeholder="Select project" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Category" required>
            <Select defaultValue={categories[0]}>
              <SelectTrigger className="h-11 w-full rounded-xl">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Daily Wage" htmlFor="wage" required>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                ₹
              </span>
              <input
                id="wage"
                type="number"
                defaultValue={750}
                className="h-11 w-full rounded-xl border border-input bg-background pl-7 pr-3 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
              />
            </div>
          </Field>

          <Field label="Joining Date" htmlFor="joining" required>
            <input id="joining" type="date" defaultValue="2026-06-18" className={inputClass} />
          </Field>

          <Field label="Employment Status" required>
            <Select defaultValue="active">
              <SelectTrigger className="h-11 w-full rounded-xl">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="on-leave">On Leave</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href="/labour"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
        >
          <X className="size-4" />
          Cancel
        </Link>
        <button
          type="reset"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
        >
          <RotateCcw className="size-4" />
          Reset
        </button>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90"
        >
          <Save className="size-4" />
          Save Labour
        </button>
      </div>
    </form>
  )
}
