import { MessageCircle } from "lucide-react";

const PHONE = "917977822082";
const DISPLAY = "+91 79 7782 2082";

export function WhatsAppFloat() {
  const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(
    "Hi Studisky team! I'd like to know more about your platform."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat on WhatsApp ${DISPLAY}`}
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3"
    >
      {/* Tooltip */}
      <span className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border shadow-card text-sm font-medium opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
        Chat with us · <span className="text-success font-semibold">{DISPLAY}</span>
      </span>

      <span className="relative">
        {/* Pulse rings */}
        <span className="absolute inset-0 rounded-full bg-success/40 animate-ping" />
        <span className="absolute -inset-1 rounded-full bg-success/20 animate-pulse" />

        {/* Button */}
        <span className="relative grid place-items-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-green text-success-foreground shadow-green group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
          <MessageCircle className="w-7 h-7 md:w-8 md:h-8 fill-white/20" strokeWidth={2.2} />
        </span>

        {/* Notification dot */}
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold grid place-items-center shadow-md">
          1
        </span>
      </span>
    </a>
  );
}
