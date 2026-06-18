import {
  Target,
  Eye,
  ShieldCheck,
  Users,
  HardHat,
  Award,
  HeartHandshake,
  Sparkles,
  Building2,
  CalendarCheck,
  Wallet,
  Factory,
  Hammer,
  TrafficCone,
  Truck,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react"
import { DashboardShell } from "@/components/dashboard/shell"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const coreValues: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    desc: "Transparent contracts and fair wages for every worker, every cycle.",
  },
  {
    icon: HardHat,
    title: "Safety First",
    desc: "Strict site safety standards and trained, equipped labour teams.",
  },
  {
    icon: HeartHandshake,
    title: "Reliability",
    desc: "Dependable workforce supply that keeps projects on schedule.",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "Skilled tradespeople delivering quality across every site.",
  },
]

const whyChooseUs = [
  "16+ years of labour contracting experience across Gujarat",
  "Verified, skilled and semi-skilled workforce on demand",
  "Digital attendance and transparent payroll management",
  "Full statutory compliance and worker welfare coverage",
  "Dedicated supervisors for every project site",
  "Rapid mobilisation for large-scale infrastructure projects",
]

const stats = [
  { value: "1,284+", label: "Active Workers" },
  { value: "18", label: "Live Projects" },
  { value: "16+", label: "Years of Service" },
  { value: "98%", label: "On-time Deployment" },
]

const services: { icon: LucideIcon; title: string }[] = [
  { icon: Users, title: "Labour Supply" },
  { icon: CalendarCheck, title: "Attendance Management" },
  { icon: Wallet, title: "Payroll" },
  { icon: HardHat, title: "Workforce Management" },
  { icon: Hammer, title: "Construction Labour" },
  { icon: Factory, title: "Industrial Labour" },
  { icon: TrafficCone, title: "Infrastructure Projects" },
  { icon: Truck, title: "Factory Labour" },
]

const leadership = [
  {
    name: "Arshad Ali Manihar",
    role: "Managing Director",
    avatar: "/team/arshad-manihar.png",
    initials: "AM",
    bio: "Leads strategy and operations, overseeing workforce deployment across all active construction and infrastructure projects.",
  },
  {
    name: "Maqsood Ali Manihar",
    role: "Founder & Company Head",
    avatar: "/team/maqsood-manihar.png",
    initials: "MM",
    bio: "Founded Manihar Labour Contractor and built its reputation for reliable, compliant and skilled labour supply.",
  },
]

function SectionHeading({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-xl font-semibold tracking-tight text-foreground text-balance">
        {title}
      </h2>
      {desc && (
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
          {desc}
        </p>
      )}
    </div>
  )
}

export default function AboutPage() {
  return (
    <DashboardShell
      title="About Company"
      subtitle="Manihar Labour Contractor · Ankleshwar, Gujarat"
    >
      {/* Hero */}
      <Card className="gap-0 overflow-hidden rounded-2xl border-border p-0 shadow-sm">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/projects/skyline-tower.png"
            alt="Manihar Labour Contractor construction site"
            className="h-56 w-full object-cover sm:h-64"
          />
          <div className="absolute inset-0 bg-foreground/55" />
          <div className="absolute inset-0 flex flex-col justify-center gap-3 p-6 sm:p-10">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
              <HardHat className="size-3.5" />
              Labour Contractor &amp; Workforce Management
            </span>
            <h2 className="max-w-xl text-2xl font-semibold leading-tight tracking-tight text-white text-balance sm:text-3xl">
              Building India&apos;s infrastructure with a reliable, skilled
              workforce.
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-white/85">
              Manihar Labour Contractor supplies and manages skilled labour for
              construction, industrial, infrastructure and warehouse projects
              across Gujarat.
            </p>
          </div>
        </div>
      </Card>

      {/* Story */}
      <Card className="gap-0 rounded-2xl border-border p-5 shadow-sm sm:p-6">
        <SectionHeading
          title="Our Story"
          desc="From a small team of tradesmen to one of Ankleshwar's most trusted labour contractors."
        />
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Founded by Maqsood Ali Manihar, Manihar Labour Contractor began with a
          simple commitment — supply honest, skilled labour and treat every
          worker fairly. Over 16 years, under the leadership of Managing
          Director Arshad Ali Manihar, the company has grown into a full-service
          workforce management partner for some of Gujarat&apos;s largest
          construction and industrial projects. Today we combine on-ground
          expertise with the SiteForce Labour Suite to deliver transparent
          attendance, payroll and deployment at scale.
        </p>
      </Card>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="gap-0 rounded-2xl border-border p-5 shadow-sm sm:p-6">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Target className="size-5" />
          </span>
          <h3 className="mt-4 text-base font-semibold text-foreground">
            Our Mission
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            To empower construction and industrial projects with dependable,
            skilled labour while ensuring fair wages, safety and dignity for
            every worker we deploy.
          </p>
        </Card>
        <Card className="gap-0 rounded-2xl border-border p-5 shadow-sm sm:p-6">
          <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Eye className="size-5" />
          </span>
          <h3 className="mt-4 text-base font-semibold text-foreground">
            Our Vision
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            To be India&apos;s most trusted workforce management partner, setting
            the benchmark for transparency, technology and worker welfare in
            labour contracting.
          </p>
        </Card>
      </div>

      {/* Core Values */}
      <div className="space-y-4">
        <SectionHeading
          title="Core Values"
          desc="The principles that guide how we work every day."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {coreValues.map((v) => {
            const Icon = v.icon
            return (
              <Card
                key={v.title}
                className="gap-0 rounded-2xl border-border p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {v.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {v.desc}
                </p>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Statistics */}
      <Card className="gap-0 rounded-2xl border-border bg-primary p-6 shadow-sm sm:p-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-semibold tracking-tight text-primary-foreground">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-primary-foreground/80">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Why Choose Us */}
      <div className="space-y-4">
        <SectionHeading
          title="Why Choose Us"
          desc="What makes Manihar Labour Contractor a dependable partner."
        />
        <Card className="gap-0 rounded-2xl border-border p-5 shadow-sm sm:p-6">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" />
                <span className="text-sm text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Leadership */}
      <div className="space-y-4">
        <SectionHeading
          title="Meet Our Leadership"
          desc="The people steering Manihar Labour Contractor."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {leadership.map((p) => (
            <Card
              key={p.name}
              className="gap-0 rounded-2xl border-border p-5 shadow-sm sm:p-6"
            >
              <div className="flex items-center gap-4">
                <Avatar className="size-16">
                  <AvatarImage src={p.avatar} alt={p.name} />
                  <AvatarFallback className="bg-primary text-lg text-primary-foreground">
                    {p.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {p.name}
                  </h3>
                  <p className="text-sm font-medium text-primary">{p.role}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {p.bio}
              </p>
            </Card>
          ))}
        </div>
      </div>

      {/* Services */}
      <div className="space-y-4">
        <SectionHeading
          title="Company Services"
          desc="End-to-end workforce solutions across industries."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {services.map((s) => {
            const Icon = s.icon
            return (
              <Card
                key={s.title}
                className="flex-row items-center gap-3 rounded-2xl border-border p-4 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <span className="text-sm font-medium text-foreground">
                  {s.title}
                </span>
              </Card>
            )
          })}
        </div>
      </div>
    </DashboardShell>
  )
}
