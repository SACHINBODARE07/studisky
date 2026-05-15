import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    emoji: "⏱️",
    q: "How long does it take to onboard my institute?",
    a: "Most institutes are up and running within 24 hours. Our team helps you import existing student data, set up batches and configure fee structures at no extra cost.",
  },
  {
    emoji: "🎁",
    q: "Do you offer a free trial?",
    a: "Yes — every plan includes a 14-day free trial with full feature access. No credit card required to start.",
  },
  {
    emoji: "👨‍👩‍👧",
    q: "Can parents and students access the platform?",
    a: "Absolutely. Parents and students get dedicated mobile-friendly portals to view attendance, fees, performance reports and announcements.",
  },
  {
    emoji: "🔒",
    q: "Is my data secure?",
    a: "All data is encrypted at rest and in transit. We run automated daily backups and offer role-based access control with detailed audit logs.",
  },
  {
    emoji: "🔌",
    q: "Do you support API integrations?",
    a: "Yes. Our REST API and webhooks let you sync Studisky with your existing website, mobile app, LMS, or accounting software. Full documentation at api.studisky.com.",
  },
  {
    emoji: "💳",
    q: "What payment methods do you accept?",
    a: "We accept all major credit/debit cards, UPI, net banking and bank transfers for annual plans.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32 bg-secondary/40 relative overflow-hidden">
      <div className="float-shape w-72 h-72 bg-accent/15 top-10 -left-20" />
      <div className="float-shape w-80 h-80 bg-primary/15 bottom-10 -right-20" style={{ animationDelay: "2s" }} />
      <div className="container max-w-3xl relative">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-blue text-accent-foreground text-xs font-semibold uppercase tracking-wider mb-4 shadow-blue">
            💬 FAQ
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Frequently asked{" "}
            <span className="gradient-text">questions 🤔</span>
          </h2>
          <p className="text-muted-foreground">Everything you need to know before getting started. ✌️</p>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-xl border border-border bg-card px-5 shadow-soft hover:shadow-card transition-shadow data-[state=open]:shadow-elegant data-[state=open]:border-primary/40"
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline py-5 group">
                <span className="flex items-center gap-3">
                  <span className="text-2xl group-hover:scale-125 group-hover:rotate-12 transition-transform">{f.emoji}</span>
                  <span>{f.q}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5 pl-11">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
