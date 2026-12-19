import { MessageCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { getWhatsAppUrl } from "@/data/center";

interface WhatsAppCTAProps {
  locale: Locale;
  label: string;
  customMessage?: string;
  variant?: "primary" | "secondary" | "outline" | "header" | "floating";
  className?: string;
}

export function WhatsAppCTA({
  locale,
  label,
  customMessage,
  variant = "primary",
  className = "",
}: WhatsAppCTAProps) {
  const href = getWhatsAppUrl(locale, customMessage);

  if (variant === "floating") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className={`fixed right-4 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-accent-dark/20 bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground shadow-md transition-colors hover:bg-accent-hover focus-visible:ring-2 focus-visible:ring-ring sm:right-6 sm:bottom-6 ${className}`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{label}</span>
      </a>
    );
  }

  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors cursor-pointer";

  const variantStyles: Record<Exclude<WhatsAppCTAProps["variant"], "floating" | undefined>, string> =
    {
      primary:
        "bg-accent text-accent-foreground px-5 py-3 text-sm sm:text-base hover:bg-accent-hover",
      secondary:
        "bg-bg-soft text-accent-dark dark:text-accent px-4 py-2.5 text-sm hover:bg-accent hover:text-accent-foreground",
      outline:
        "border border-accent text-accent px-5 py-2.5 text-sm hover:bg-accent hover:text-accent-foreground",
      header:
        "bg-accent text-accent-foreground px-3.5 py-2 text-sm hover:bg-accent-hover",
    };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
