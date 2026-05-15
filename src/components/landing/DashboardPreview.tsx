import { useReveal } from "@/hooks/use-reveal";
import { CheckCircle2 } from "lucide-react";
import dashboardImg from "@/assets/dashboard-preview.jpg";

const points = [
  "Real-time KPIs across attendance, fees and performance",
  "Drill into any student or batch in a single click",
  "Customizable widgets, exports and scheduled reports",
  "Mobile-first design — works beautifully on every device",
];

export function DashboardPreview() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="preview" className="py-24 md:py-32 bg-gradient-to-b from-background via-secondary/40 to-background relative overflow-hidden">
      <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div ref={ref} className="reveal">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
              Admin Dashboard
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-5 leading-tight">
              A control center{" "}
              <span className="gradient-text">your team will love.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Every metric that matters, exactly where you expect it. Designed in close collaboration with hundreds of institute administrators.
            </p>
            <ul className="space-y-3.5">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 shrink-0" />
                  <span className="text-foreground/90">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative group">
            <div className="absolute -inset-3 bg-gradient-primary rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
            <div className="relative rounded-2xl overflow-hidden border border-border shadow-elegant bg-card">
              <img
                src={dashboardImg}
                alt="Studisky admin panel"
                loading="lazy"
                width={1600}
                height={1024}
                className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
