import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, PlayCircle } from "lucide-react";
import dashboardImg from "@/assets/dashboard-preview.jpg";

const bgImages = [
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1920&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=1920&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1920&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1920&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1920&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1920&q=80&auto=format&fit=crop",
];

export function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % bgImages.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background image carousel */}
      <div className="absolute inset-0 pointer-events-none">
        {bgImages.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            aria-hidden="true"
            loading={i === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 w-full h-full object-cover ${
              current === i ? "opacity-100 scale-105" : "opacity-0 scale-100"
            }`}
            style={{ transition: "opacity 1.8s ease-in-out, transform 8s ease-out" }}
          />
        ))}
        <div className="absolute inset-0 bg-background/85 dark:bg-background/80 backdrop-blur-[2px]" />
        <div className="absolute inset-0 gradient-mesh-bg" />
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px] animate-glow-pulse" />
      </div>

      {/* Floating decorative shapes */}
      <div className="float-shape w-24 h-24 bg-primary/40 top-32 left-[8%]" />
      <div className="float-shape w-16 h-16 bg-accent/40 top-48 right-[10%]" style={{ animationDelay: "1.5s" }} />
      <div className="float-shape w-20 h-20 bg-success/40 bottom-40 left-[12%]" style={{ animationDelay: "3s" }} />
      <div className="float-shape w-14 h-14 bg-tertiary/50 bottom-60 right-[15%]" style={{ animationDelay: "2s" }} />

      {/* Carousel dots */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
        {bgImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Background ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              current === i ? "w-8 bg-gradient-primary shadow-elegant" : "w-1.5 bg-foreground/20 hover:bg-foreground/40"
            }`}
          />
        ))}
      </div>

      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <a
            href="#features"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-medium mb-8 hover:scale-105 transition-transform"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>🎉 New: API platform now live</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] mb-6">
            Run Your Institute{" "}
            <span className="gradient-text">Smarter 🚀</span>
            <br />
            with <span className="relative inline-block">
              Studisky
              <span className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-yellow rounded-full -z-10 opacity-60" />
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            The <span className="text-primary font-semibold">all-in-one</span> student management platform for{" "}
            <span className="text-accent font-semibold">coaching classes</span>,{" "}
            <span className="text-success font-semibold">schools</span>, and{" "}
            <span className="text-primary font-semibold">EdTech businesses</span>. Automate operations, track performance, and grow with confidence. ✨
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button variant="rainbow" size="xl" asChild>
              <a href="#contact">
                🚀 Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button variant="glass" size="xl" asChild>
              <a href="#preview">
                <PlayCircle className="w-5 h-5 text-primary" />
                Request Demo
              </a>
            </Button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-2 text-sm">
            <span className="text-success font-medium">✅ 14-day free trial</span>
            <span className="text-accent font-medium">💳 No credit card required</span>
            <span className="text-primary font-medium">⚡ Setup in minutes</span>
          </div>
        </div>

        {/* Dashboard preview with 3D tilt */}
        <div className="relative mt-20 max-w-6xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s", perspective: "1500px" }}>
          <div className="absolute -inset-6 bg-gradient-rainbow rounded-3xl blur-3xl opacity-40 animate-glow-pulse" />
          <div
            className="relative rounded-2xl overflow-hidden border border-border/60 shadow-3d bg-card transition-transform duration-700 hover:rotate-0"
            style={{ transform: "rotateX(8deg) rotateY(-2deg)" }}
          >
            <img
              src={dashboardImg}
              alt="Studisky admin dashboard showing student analytics, attendance trends and fee collection"
              width={1600}
              height={1024}
              className="w-full h-auto"
            />
          </div>

          {/* Floating mini stat cards */}
          <div className="hidden md:flex absolute -left-6 top-1/3 px-4 py-3 rounded-xl bg-card border border-border shadow-3d items-center gap-3 animate-bounce-soft">
            <div className="w-10 h-10 rounded-lg bg-gradient-green grid place-items-center text-success-foreground font-bold">↑</div>
            <div>
              <div className="text-xs text-muted-foreground">Collections</div>
              <div className="font-display font-bold">+₹2.4L</div>
            </div>
          </div>
          <div className="hidden md:flex absolute -right-6 bottom-1/4 px-4 py-3 rounded-xl bg-card border border-border shadow-3d items-center gap-3 animate-bounce-soft" style={{ animationDelay: "1s" }}>
            <div className="w-10 h-10 rounded-lg bg-gradient-blue grid place-items-center text-accent-foreground font-bold">98%</div>
            <div>
              <div className="text-xs text-muted-foreground">Attendance</div>
              <div className="font-display font-bold">This week</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
