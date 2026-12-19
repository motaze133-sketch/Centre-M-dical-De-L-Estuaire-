import type { Locale } from "@/lib/i18n/config";
import { socialLinksList, type SocialPlatform } from "@/data/social";

interface SocialLinksProps {
  locale: Locale;
  title: string;
  comingSoonLabel: string;
  variant?: "footer" | "contact";
}

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  const cls = "h-4 w-4 shrink-0";
  switch (platform) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
          <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zM17.25 5.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

export function SocialLinks({
  locale,
  title,
  comingSoonLabel,
  variant = "footer",
}: SocialLinksProps) {
  return (
    <div className={variant === "contact" ? "rounded-xl border border-border bg-surface p-6" : ""}>
      <h2
        className={
          variant === "footer"
            ? "font-heading text-xs font-semibold uppercase tracking-wider text-text-primary"
            : "font-heading text-base font-bold text-text-primary"
        }
      >
        {title}
      </h2>

      <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
        {socialLinksList.map((item) => {
          const isActive = item.enabled && Boolean(item.url);

          if (isActive && item.url) {
            return (
              <li key={item.id}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.ariaLabel[locale]}
                  className="inline-flex w-full items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-text-primary transition-colors hover:border-accent/50 hover:bg-bg-soft hover:text-accent sm:w-auto"
                >
                  <SocialIcon platform={item.id} />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          }

          return (
            <li key={item.id}>
              <span
                aria-disabled="true"
                title={`${item.label} — ${comingSoonLabel}`}
                className="inline-flex w-full cursor-not-allowed items-center justify-between gap-2 rounded-lg border border-border/80 bg-bg-primary/60 px-3 py-2 text-xs text-text-secondary opacity-85 sm:w-auto"
              >
                <span className="inline-flex items-center gap-2 font-medium text-text-primary/80">
                  <SocialIcon platform={item.id} />
                  <span>{item.label}</span>
                </span>
                <span className="rounded bg-bg-soft px-1.5 py-0.5 text-[10px] font-semibold text-accent-dark dark:text-accent">
                  {comingSoonLabel}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
