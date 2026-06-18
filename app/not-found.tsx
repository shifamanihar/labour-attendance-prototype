import Link from "next/link"
import { HardHat, Home, LifeBuoy, ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-12 text-center">
      <Link
        href="/"
        className="flex items-center gap-2.5"
        aria-label="SiteForce home"
      >
        <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <HardHat className="size-5" />
        </div>
        <div className="text-left leading-tight">
          <p className="text-sm font-semibold text-foreground">SiteForce</p>
          <p className="text-xs text-muted-foreground">Labour Suite</p>
        </div>
      </Link>

      <div className="mt-12 flex flex-col items-center">
        <span className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <HardHat className="size-8" />
        </span>
        <p className="mt-6 text-6xl font-semibold tracking-tight text-foreground sm:text-7xl">
          404
        </p>
        <h1 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
          Page Not Found
        </h1>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground text-pretty">
          The page you&apos;re looking for has moved, been renamed, or never
          existed. Let&apos;s get you back on site.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30 transition-opacity hover:opacity-90"
          >
            <Home className="size-4" />
            Back to Dashboard
          </Link>
          <Link
            href="/help"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            <LifeBuoy className="size-4" />
            Visit Help Center
          </Link>
        </div>
      </div>

      <p className="mt-12 text-xs text-muted-foreground">
        &copy; 2026 SiteForce Labour Suite · Manihar Labour Contractor
      </p>
    </main>
  )
}
