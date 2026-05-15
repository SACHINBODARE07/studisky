import { useRef, useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, ChevronLeft, ChevronRight, Pause, Play, Quote, ArrowRight } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Rohan Mehta",
    role: "Director, Mehta Coaching Classes",
    quote: "Studisky cut our admin work by 60%. Fee reminders alone collect ₹2 lakhs more every month. Game-changer.",
    rating: 5,
    initials: "RM",
    emoji: "🚀",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=160&fit=crop&crop=faces&q=80",
  },
  {
    name: "Priya Sharma",
    role: "Principal, Sunrise Academy",
    quote: "We replaced three different tools with Studisky. The attendance and parent communication features are best-in-class.",
    rating: 5,
    initials: "PS",
    emoji: "⭐",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&h=160&fit=crop&crop=faces&q=80",
  },
  {
    name: "Arjun Kapoor",
    role: "Founder, EduPro Online",
    quote: "The API let our developers integrate Studisky into our LMS in two days. Documentation is excellent.",
    rating: 5,
    initials: "AK",
    emoji: "💎",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=160&fit=crop&crop=faces&q=80",
  },
  {
    name: "Dr. Neha Verma",
    role: "Vice Principal, GreenWood College",
    quote: "Performance analytics helped us identify struggling students early. Pass rates jumped by 18% this year.",
    rating: 5,
    initials: "NV",
    emoji: "🎯",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=160&h=160&fit=crop&crop=faces&q=80",
  },
  {
    name: "Karan Patel",
    role: "Owner, BrightFuture Tutorials",
    quote: "Setup took just one afternoon. My staff loves the simple UI and parents finally get instant fee receipts on WhatsApp.",
    rating: 5,
    initials: "KP",
    emoji: "✨",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=160&h=160&fit=crop&crop=faces&q=80",
  },
];

const avatarGradients = [
  "bg-gradient-primary",
  "bg-gradient-blue",
  "bg-gradient-green",
  "bg-gradient-yellow",
  "bg-gradient-rainbow",
];

function Avatar({ src, initials, gradient }: { src: string; initials: string; gradient: string }) {
  const [error, setError] = useState(false);
  if (error || !src) {
    return (
      <div
        className={`w-12 h-12 rounded-full ${gradient} grid place-items-center text-primary-foreground font-semibold text-sm shadow-soft ring-2 ring-background`}
      >
        {initials}
      </div>
    );
  }
  return (
    <div className="relative w-12 h-12 rounded-full overflow-hidden shadow-soft ring-2 ring-background">
      <img
        src={src}
        alt={initials}
        loading="lazy"
        decoding="async"
        width={48}
        height={48}
        onError={() => setError(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export function Testimonials() {
  const headerRef = useReveal<HTMLDivElement>();
  const sectionRef = useRef<HTMLElement>(null);
  const autoplay = useRef(
    Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: false,
      containScroll: "trimSnaps",
      skipSnaps: false,
      duration: 28,
    },
    [autoplay.current]
  );

  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (!emblaApi) return;
    setSnaps(emblaApi.scrollSnapList());
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onSelect();
  }, [emblaApi]);

  // Pause autoplay when section out of viewport
  useEffect(() => {
    const ap = autoplay.current;
    const el = sectionRef.current;
    if (!ap || !el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          if (playing) ap.play();
        } else {
          ap.stop();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [playing]);

  const togglePlay = useCallback(() => {
    const ap = autoplay.current;
    if (!ap) return;
    if (playing) ap.stop();
    else if (inView) ap.play();
    setPlaying(!playing);
  }, [playing, inView]);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden"
    >
      <div className="float-shape w-80 h-80 bg-primary/15 top-20 -left-20" />
      <div className="float-shape w-96 h-96 bg-accent/15 bottom-10 -right-32" style={{ animationDelay: "2.5s" }} />
      <div className="float-shape w-64 h-64 bg-success/15 top-1/2 left-1/2" style={{ animationDelay: "4s" }} />

      <div className="container relative">
        <div ref={headerRef} className="reveal max-w-2xl mx-auto text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-blue text-primary-foreground text-xs font-semibold uppercase tracking-wider mb-4 shadow-blue">
            ❤️ Loved by educators
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-5">
            Trusted by <span className="gradient-text">500+ institutes 🏆</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From single-classroom coaching centers to multi-campus colleges. ✨
          </p>
        </div>

        {/* Carousel — full-bleed swipe area on mobile for bigger hit zone */}
        <div className="relative max-w-6xl mx-auto">
          <div
            ref={emblaRef}
            className="overflow-hidden -mx-6 sm:mx-0 px-6 sm:px-1 py-4 cursor-grab active:cursor-grabbing touch-pan-y select-none"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <div className="flex -ml-4">
              {testimonials.map((t, idx) => (
                <div
                  key={t.name}
                  className="pl-4 shrink-0 grow-0 basis-[88%] sm:basis-1/2 lg:basis-1/3"
                >
                  <article className="relative h-full p-6 sm:p-7 rounded-2xl bg-gradient-card border border-border shadow-soft hover:shadow-3d hover:-translate-y-1 transition-all duration-500 group flex flex-col">
                    <Quote className="absolute top-5 right-5 w-10 h-10 text-primary/10 group-hover:text-primary/25 transition-colors" />
                    <div className="text-3xl mb-3">{t.emoji}</div>
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-tertiary text-tertiary"
                          style={{ animation: `bounce-soft 2s ease-in-out ${i * 0.1}s infinite` }}
                        />
                      ))}
                      <span className="ml-1 text-xs font-semibold text-muted-foreground">
                        {t.rating}.0
                      </span>
                    </div>
                    <p className="text-foreground/90 leading-relaxed mb-6 min-h-[110px]">
                      "{t.quote}"
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-5 border-t border-border">
                      <Avatar
                        src={t.image}
                        initials={t.initials}
                        gradient={avatarGradients[idx % avatarGradients.length]}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm truncate">{t.name}</div>
                        <div className="text-xs text-muted-foreground truncate">{t.role}</div>
                      </div>
                    </div>
                    <Button
                      variant="rainbow"
                      size="sm"
                      className="mt-4 w-full"
                      asChild
                    >
                      <a href="https://panel.studisky.com/" target="_blank" rel="noreferrer">
                        🚀 Start Free Trial
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </Button>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Prev/Next desktop buttons */}
          <button
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Previous testimonial"
            className="hidden md:grid place-items-center absolute -left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-card border border-border shadow-card hover:shadow-elegant hover:bg-gradient-primary hover:text-primary-foreground hover:border-primary hover:scale-110 transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Next testimonial"
            className="hidden md:grid place-items-center absolute -right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-card border border-border shadow-card hover:shadow-elegant hover:bg-gradient-primary hover:text-primary-foreground hover:border-primary hover:scale-110 transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Controls: dots + play/pause with bigger hit areas on mobile */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Previous"
            className="md:hidden w-11 h-11 rounded-full grid place-items-center bg-card border border-border shadow-soft active:scale-95 hover:bg-secondary"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-1.5 px-2 py-2">
            {snaps.map((_, i) => (
              <button
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className="group relative h-8 grid place-items-center"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    selected === i
                      ? "w-8 bg-gradient-primary shadow-elegant"
                      : "w-2 bg-border group-hover:bg-muted-foreground/40"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            onClick={togglePlay}
            aria-label={playing ? "Pause autoplay" : "Play autoplay"}
            className="w-11 h-11 md:w-9 md:h-9 rounded-full grid place-items-center bg-card border border-border shadow-soft hover:bg-gradient-primary hover:text-primary-foreground hover:border-primary transition-all"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Next"
            className="md:hidden w-11 h-11 rounded-full grid place-items-center bg-card border border-border shadow-soft active:scale-95 hover:bg-secondary"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
