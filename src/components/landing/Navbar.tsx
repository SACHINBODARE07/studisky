import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { GraduationCap, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#home", label: "Home", emoji: "🏠" },
  { href: "#features", label: "Features", emoji: "✨" },
  { href: "#pricing", label: "Pricing", emoji: "💎" },
  { href: "#faq", label: "FAQ", emoji: "💬" },
  { href: "#contact", label: "Contact", emoji: "📞" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scrollspy
  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry most in view
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      {
        // Trigger when section's middle crosses ~35% from top
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-display font-bold text-lg group">
  
 <span className="grid place-items-center w-10 h-10 overflow-hidden">
  <img
    src="/logo.PNG"
    alt="Studisky Logo"
    className="w-full h-full object-contain mix-blend-multiply"
  />
</span>

  {/* <span className="gradient-text">Studisky</span> */}
</a>

        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-card/40 backdrop-blur border border-border/40">
          {links.map((l) => {
            const id = l.href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={l.href}
                href={l.href}
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-300 flex items-center gap-1.5 ${
                  isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 rounded-full bg-gradient-primary shadow-elegant -z-10" />
                )}
                <span className={isActive ? "" : "opacity-70"}>{l.emoji}</span>
                <span>{l.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="sm" asChild>
            <a href="https://panel.studisky.com/" target="_blank" rel="noreferrer">Sign in</a>
          </Button>
          <Button variant="rainbow" size="sm" asChild>
            <a href="#contact">🚀 Free Trial</a>
          </Button>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            className="p-2 rounded-md hover:bg-secondary"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {open && (
        <div className="md:hidden glass border-t border-border/50 animate-fade-in">
          <div className="container py-4 flex flex-col gap-1">
            {links.map((l) => {
              const id = l.href.slice(1);
              const isActive = active === id;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
                    isActive
                      ? "bg-gradient-primary text-primary-foreground shadow-elegant"
                      : "hover:bg-secondary"
                  }`}
                >
                  <span>{l.emoji}</span>
                  {l.label}
                </a>
              );
            })}
            <Button variant="rainbow" size="sm" asChild className="mt-2">
              <a href="#contact">🚀 Start Free Trial</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
