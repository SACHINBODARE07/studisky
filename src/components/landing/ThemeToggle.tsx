import { useEffect, useState } from "react";
import { Moon, Sun, Palette, Check } from "lucide-react";

type Theme = "blue" | "orange" | "violet" | "green" | "rose";

const themes: { id: Theme; label: string; swatch: string }[] = [
  { id: "blue", label: "Ocean Blue", swatch: "linear-gradient(135deg,#3b82f6,#2563eb)" },
  { id: "orange", label: "Sunset", swatch: "linear-gradient(135deg,#f97316,#fb923c)" },
  { id: "violet", label: "Royal Violet", swatch: "linear-gradient(135deg,#8b5cf6,#a855f7)" },
  { id: "green", label: "Emerald", swatch: "linear-gradient(135deg,#10b981,#22c55e)" },
  { id: "rose", label: "Rose Pop", swatch: "linear-gradient(135deg,#f43f5e,#ec4899)" },
];

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [theme, setTheme] = useState<Theme>("blue");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const savedDark = localStorage.getItem("studisky-dark") === "1";
    const savedTheme = (localStorage.getItem("studisky-theme") as Theme) || "blue";
    setDark(savedDark);
    setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("studisky-dark", dark ? "1" : "0");
  }, [dark]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("studisky-theme", theme);
  }, [theme]);

  return (
    <div className="flex items-center gap-1.5">
      <div className="relative">
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Choose accent color"
          className="grid place-items-center w-9 h-9 rounded-full bg-card border border-border shadow-soft hover:scale-110 hover:shadow-elegant transition-all"
        >
          <Palette className="w-4 h-4 text-primary" />
        </button>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <div className="absolute right-0 mt-2 z-50 p-2 rounded-2xl bg-card border border-border shadow-3d animate-scale-in min-w-[180px]">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground px-2 py-1">
                Accent color
              </div>
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id);
                    setOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-secondary transition-colors text-left"
                >
                  <span
                    className="w-5 h-5 rounded-full shadow-soft ring-1 ring-border"
                    style={{ background: t.swatch }}
                  />
                  <span className="text-xs font-medium flex-1">{t.label}</span>
                  {theme === t.id && <Check className="w-3.5 h-3.5 text-primary" />}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <button
        onClick={() => setDark(!dark)}
        aria-label="Toggle dark mode"
        className="grid place-items-center w-9 h-9 rounded-full bg-card border border-border shadow-soft hover:scale-110 hover:shadow-elegant transition-all"
      >
        {dark ? (
          <Sun className="w-4 h-4 text-tertiary animate-spin-slow" />
        ) : (
          <Moon className="w-4 h-4 text-accent" />
        )}
      </button>
    </div>
  );
}
