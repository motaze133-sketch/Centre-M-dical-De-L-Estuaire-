import Image from "next/image";
import { Award, MapPin, Stethoscope, UserCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/getDictionary";
import { centerInfo } from "@/data/center";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

interface FounderViewProps {
  locale: Locale;
  dict: Dictionary;
}

export function FounderView({ locale, dict }: FounderViewProps) {
  return (
    <div className="bg-bg-primary">
      {/* Header */}
      <section className="border-b border-border bg-bg-secondary py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            {dict.founder.eyebrow}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {dict.founder.title}
          </h1>
          <p className="mt-3 text-base font-medium text-text-secondary sm:text-lg">
            {centerInfo.founder.role[locale]} — {centerInfo.founder.specialty[locale]}
          </p>
        </div>
      </section>

      {/* Profile */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-xl border border-border bg-bg-secondary">
              <Image
                src={centerInfo.founder.image}
                alt={dict.home.founder.imageAlt}
                width={445}
                height={366}
                priority
                sizes="(max-width: 1024px) 90vw, 448px"
                className="h-auto w-full object-cover object-top"
              />
            </div>

            <dl className="mt-6 divide-y divide-border rounded-xl border border-border bg-surface">
              <div className="flex items-center gap-3 p-4">
                <UserCheck className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-text-secondary">{dict.founder.roleLabel}</dt>
                  <dd className="text-sm font-semibold text-text-primary">
                    {centerInfo.founder.role[locale]}
                  </dd>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4">
                <Stethoscope className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-text-secondary">{dict.founder.specialtyLabel}</dt>
                  <dd className="text-sm font-semibold text-text-primary">
                    {centerInfo.founder.specialty[locale]}
                  </dd>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4">
                <Award className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-text-secondary">{dict.founder.experienceLabel}</dt>
                  <dd className="text-sm font-semibold text-text-primary">
                    {dict.founder.experienceValue}
                  </dd>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4">
                <MapPin className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-text-secondary">{dict.founder.locationLabel}</dt>
                  <dd className="text-sm font-semibold text-text-primary">
                    {centerInfo.address.full[locale]}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="font-heading text-2xl font-bold text-text-primary">
                {dict.home.founder.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text-secondary">
                {dict.founder.intro}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-bg-secondary p-6 sm:p-8">
              <h3 className="font-heading text-xl font-bold text-text-primary">
                {dict.founder.approachTitle}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                {dict.founder.approachText}
              </p>
            </div>

            <div className="rounded-xl border border-accent/25 bg-bg-soft p-6 sm:p-8">
              <h3 className="font-heading text-xl font-bold text-text-primary">
                {dict.founder.ctaTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
                {dict.founder.ctaText}
              </p>
              <div className="mt-5">
                <WhatsAppCTA locale={locale} label={dict.whatsapp.ctaContact} variant="primary" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
