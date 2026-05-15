import { Users, CalendarCheck, Wallet, LineChart, Code2, ShieldCheck } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const features = [
  {
    icon: Users,
    title: "Student Management",
    desc: "Centralized profiles, enrollment, batches, parent contacts and document storage — all searchable in one place.",
    gradient: "bg-gradient-primary",
    glow: "shadow-elegant",
    tint: "from-primary/10 to-primary/0",
  },
  {
    icon: CalendarCheck,
    title: "Attendance Tracking",
    desc: "QR, biometric or manual check-ins with automated parent SMS and detailed daily, weekly and monthly reports.",
    gradient: "bg-gradient-blue",
    glow: "shadow-blue",
    tint: "from-accent/10 to-accent/0",
  },
  {
    icon: Wallet,
    title: "Fee Management",
    desc: "Recurring invoices, partial payments, online collection, automated reminders and a complete audit trail.",
    gradient: "bg-gradient-green",
    glow: "shadow-green",
    tint: "from-success/10 to-success/0",
  },
  {
    icon: LineChart,
    title: "Performance Analytics",
    desc: "Track scores across tests and subjects. Spot trends, intervene early and share progress reports with parents.",
    gradient: "bg-gradient-yellow",
    glow: "shadow-elegant",
    tint: "from-tertiary/15 to-tertiary/0",
  },
  {
    icon: Code2,
    title: "API Integration",
    desc: "Connect Studisky to your website, mobile app or LMS with our REST API and webhook events.",
    gradient: "bg-gradient-blue",
    glow: "shadow-blue",
    tint: "from-accent/10 to-accent/0",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Ready",
    desc: "Role-based access, encrypted backups, audit logs and 99.9% uptime — trusted by institutes nationwide.",
    gradient: "bg-gradient-primary",
    glow: "shadow-elegant",
    tint: "from-primary/10 to-primary/0",
  },
];

function FeatureCard({ icon: Icon, title, desc, idx, gradient, glow, tint }: typeof features[0] & { idx: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="reveal tilt-on-hover group relative p-7 rounded-2xl border border-border bg-gradient-card shadow-soft hover:shadow-3d transition-all duration-500"
      style={{ transitionDelay: `${idx * 60}ms` }}
    >
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${tint} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      <div className="relative">
        <div className={`w-14 h-14 rounded-2xl ${gradient} grid place-items-center ${glow} mb-5 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500`}>
          <Icon className="w-7 h-7 text-primary-foreground drop-shadow" />
        </div>
        <h3 className="font-display text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground leading-relaxed text-sm">{desc}</p>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="py-24 md:py-32 relative overflow-hidden">
      <div className="float-shape w-72 h-72 bg-primary/15 top-20 -left-20" />
      <div className="float-shape w-96 h-96 bg-accent/15 bottom-10 -right-32" style={{ animationDelay: "2s" }} />
      <div className="container relative">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider mb-4 shadow-elegant">
            ✨ Everything you need
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-5">
            One platform.{" "}
            <span className="gradient-text">Endless possibilities. 🎯</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Replace <span className="text-primary font-semibold">five different tools</span> with a single, beautifully designed platform built for modern education. 💡
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
