import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="container">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-hero p-12 md:p-20 text-center shadow-elegant">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-white/20 blur-3xl animate-glow-pulse" />
          <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-accent/30 blur-3xl animate-glow-pulse" />

          <div className="relative max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur text-primary-foreground text-xs font-semibold uppercase tracking-wider mb-5">
              📞 Contact Us
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Get started today. 🚀
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 max-w-xl mx-auto">
              Join <span className="font-bold">500+ institutes</span> already running smarter with Studisky. Start your free 14-day trial — no credit card required. ✨
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="xl" variant="glass" className="bg-background text-foreground hover:bg-background/95" asChild>
                <a href="https://panel.studisky.com/" target="_blank" rel="noreferrer">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
              <Button size="xl" variant="glass" className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="mailto:hello@studisky.com">Talk to Sales</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
