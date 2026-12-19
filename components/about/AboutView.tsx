import Link from "next/link";
import { ArrowRight, CheckCircle2, HeartHandshake, ShieldCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/getDictionary";
import { getRoutePath } from "@/lib/i18n/routes";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

interface AboutViewProps {
  locale: Locale;
  dict: Dictionary;
}

export function AboutView({ locale, dict }: AboutViewProps) {
  return (
    <div className="bg-bg-primary">
      {/* Page Header */}
      <section className="border-b border-border bg-bg-secondary py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            {dict.about.eyebrow}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {dict.about.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {dict.about.subtitle}
          </p>
        </div>
      </section>

      {/* Institutional identity & Mission */}
      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-text-primary">
              {dict.about.institutional.title}
            </h2>
            <p className="text-base leading-relaxed text-text-secondary">
              {dict.about.institutional.p1}
            </p>
            <p className="text-base leading-relaxed text-text-secondary">
              {dict.about.institutional.p2}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border bg-bg-soft p-6 sm:p-8">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface text-accent border border-border">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-xl font-bold text-text-primary">
                {dict.about.mission.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                {dict.about.mission.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-border bg-bg-secondary py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-text-primary sm:text-3xl">
            {dict.about.values.title}
          </h2>
          <div className="mt-8 grid divide-y divide-border rounded-xl border border-border bg-surface sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {dict.about.values.items.map((val) => (
              <div key={val.title} className="p-6">
                <ShieldCheck className="h-5 w-5 text-accent" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-base font-bold text-text-primary">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Positioning & Areas */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-border bg-surface p-6 sm:p-10">
            <h2 className="font-heading text-2xl font-bold text-text-primary">
              {dict.about.positioning.title}
            </h2>
            <p className="mt-3 max-w-3xl text-base text-text-secondary">
              {dict.about.positioning.description}
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {dict.about.positioning.areas.map((area) => (
                <li key={area} className="flex items-center gap-3 text-sm font-medium text-text-primary sm:text-base">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border pt-6">
              <WhatsAppCTA locale={locale} label={dict.whatsapp.ctaPrimary} variant="primary" />
              <Link
                href={getRoutePath("specialties", locale)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
              >
                <span>{dict.home.specialties.viewAll}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
