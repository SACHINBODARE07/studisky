import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

type Cycle = "monthly" | "yearly";

const tiers = [
  {
    name: "Starter",
    desc: "For small coaching classes just getting started.",
    monthly: 1499,
    yearly: 1199,
    features: [
      "Up to 200 students",
      "Attendance & fees",
      "Parent SMS (1k/mo)",
      "Email support",
    ],
    cta: "Start Free Trial",
    highlight: false,
  },
  {
    name: "Growth",
    desc: "For growing institutes that need more power.",
    monthly: 3999,
    yearly: 3199,
    features: [
      "Up to 1,500 students",
      "Performance analytics",
      "Parent SMS (10k/mo)",
      "API access",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    desc: "For multi-branch institutes & EdTech businesses.",
    monthly: null,
    yearly: null,
    features: [
      "Unlimited students",
      "Multi-branch & roles",
      "Custom integrations",
      "Dedicated CSM",
      "99.9% SLA",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

function Tier({ tier, cycle, idx }: { tier: typeof tiers[0]; cycle: Cycle; idx: number }) {
  const ref = useReveal<HTMLDivElement>();
  const price = cycle === "monthly" ? tier.monthly : tier.yearly;
  return (
    <div
      ref={ref}
      className={`reveal relative p-8 rounded-2xl border transition-all duration-500 ${
        tier.highlight
          ? "border-primary bg-gradient-card shadow-3d lg:scale-105 hover:-translate-y-2"
          : "border-border bg-card shadow-soft hover:shadow-3d hover:-translate-y-2 tilt-on-hover"
      }`}
      style={{ transitionDelay: `${idx * 80}ms` }}
    >
      {tier.highlight && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-primary text-primary-foreground text-xs font-semibold shadow-elegant">
          Most Popular
        </div>
      )}
      <h3 className="font-display text-2xl font-bold mb-1">{tier.name}</h3>
      <p className="text-sm text-muted-foreground mb-6 min-h-[40px]">{tier.desc}</p>

      <div className="mb-6 min-h-[68px]">
        {price === null ? (
          <div className="font-display text-4xl font-bold">Custom</div>
        ) : (
          <div className="flex items-baseline gap-1">
            <span className="font-display text-5xl font-bold">₹{price.toLocaleString("en-IN")}</span>
            <span className="text-muted-foreground text-sm">/mo</span>
          </div>
        )}
        {cycle === "yearly" && price !== null && (
          <div className="text-xs text-success mt-1 font-medium">Billed yearly · Save 20%</div>
        )}
      </div>

      <Button variant={tier.highlight ? "hero" : "outline"} className="w-full mb-7" size="lg" asChild>
        <a href="#contact">{tier.cta}</a>
      </Button>

      <ul className="space-y-3">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <Check className="w-4 h-4 text-success mt-0.5 shrink-0" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>("monthly");

  return (
    <section id="pricing" className="py-24 md:py-32 relative">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-green text-success-foreground text-xs font-semibold uppercase tracking-wider mb-4 shadow-green">
            💎 Pricing
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-5">
            Simple, transparent{" "}
            <span className="gradient-text">pricing 💰</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Pick a plan that grows with your institute. <span className="text-success font-semibold">Cancel anytime.</span> 🎁
          </p>

          <div className="inline-flex items-center p-1 rounded-full border border-border bg-card shadow-soft">
            {(["monthly", "yearly"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCycle(c)}
                className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-all ${
                  cycle === c
                    ? "bg-gradient-primary text-primary-foreground shadow-elegant"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
                {c === "yearly" && (
                  <span className="ml-2 text-xs px-1.5 py-0.5 rounded-full bg-success/20 text-success">-20%</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {tiers.map((t, i) => (
            <Tier key={t.name} tier={t} cycle={cycle} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
