import { GraduationCap, Twitter, Linkedin, Github } from "lucide-react";

const cols = [
  {
    title: "Product",
    links: [
      { label: "Home", href: "https://studisky.com/" },
      { label: "Admin Panel", href: "https://panel.studisky.com/" },
      { label: "API Platform", href: "https://api.studisky.com/" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Customers", href: "#testimonials" },
      { label: "Contact", href: "mailto:hello@studisky.com" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "https://api.studisky.com/" },
      { label: "FAQ", href: "#faq" },
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 font-display font-bold text-lg mb-4">
              <span className="grid place-items-center w-10 h-10 overflow-hidden">
  <img
    src="/logo.PNG"
    alt="Studisky Logo"
    className="w-full h-full object-contain mix-blend-multiply"
  />
</span>
              {/* <span>Studisky</span> */}
            </a>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed mb-5">
              The all-in-one student management platform for modern institutes.
            </p>
            <div className="flex gap-3">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg border border-border grid place-items-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <div className="font-display font-semibold mb-4 text-sm">{c.title}</div>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Studisky. All rights reserved.</div>
          <div>Made with ♥ for educators.</div>
        </div>
      </div>
    </footer>
  );
}
