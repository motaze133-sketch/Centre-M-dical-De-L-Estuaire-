"use client";

import { useState } from "react";
import Image from "next/image";
import { Activity, CheckCircle2, Microscope, Shield, Stethoscope } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/getDictionary";
import { pathologies, specialties, type PathologyItem, type SpecialtyItem } from "@/data/specialties";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

interface SpecialtiesViewProps {
  locale: Locale;
  dict: Dictionary;
}

type CategoryFilter = "all" | PathologyItem["category"];

function SpecialtyIcon({ icon }: { icon: SpecialtyItem["icon"] }) {
  const cls = "h-6 w-6 text-accent";
  switch (icon) {
    case "stethoscope":
      return <Stethoscope className={cls} aria-hidden="true" />;
    case "activity":
      return <Activity className={cls} aria-hidden="true" />;
    case "shield":
      return <Shield className={cls} aria-hidden="true" />;
    case "microscope":
      return <Microscope className={cls} aria-hidden="true" />;
  }
}

export function SpecialtiesView({ locale, dict }: SpecialtiesViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");

  const filteredPathologies =
    selectedCategory === "all"
      ? pathologies
      : pathologies.filter((p) => p.category === selectedCategory);

  const filterButtons: { key: CategoryFilter; label: string }[] = [
    { key: "all", label: dict.specialtiesPage.categories.all },
    { key: "digestive", label: dict.specialtiesPage.categories.digestive },
    { key: "hepatic", label: dict.specialtiesPage.categories.hepatic },
    { key: "inflammatory", label: dict.specialtiesPage.categories.inflammatory },
    { key: "preventive", label: dict.specialtiesPage.categories.preventive },
  ];

  return (
    <div className="bg-bg-primary">
      {/* Header */}
      <section className="border-b border-border bg-bg-secondary py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            {dict.specialtiesPage.eyebrow}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {dict.specialtiesPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {dict.specialtiesPage.subtitle}
          </p>
        </div>
      </section>

      {/* 4 Detailed Specialties */}
      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {specialties.map((spec) => (
            <article
              key={spec.id}
              id={spec.id}
              className="scroll-mt-24 rounded-xl border border-border bg-surface p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-bg-soft">
                    <SpecialtyIcon icon={spec.icon} />
                  </div>
                  <h2 className="mt-4 font-heading text-2xl font-bold text-text-primary">
                    {spec.title[locale]}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-text-secondary">
                    {spec.fullDescription[locale]}
                  </p>
                </div>

                <div className="space-y-5 lg:col-span-5">
                  <div className="overflow-hidden rounded-lg border border-border bg-bg-secondary">
                    <Image
                      src={spec.image}
                      alt={spec.imageAlt[locale]}
                      width={640}
                      height={360}
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="aspect-video h-auto w-full object-cover"
                    />
                  </div>
                  <div className="rounded-lg border border-border bg-bg-secondary p-6">
                    <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-text-primary">
                      {dict.specialtiesPage.focusLabel}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {spec.focusAreas[locale].map((area) => (
                        <li
                          key={area}
                          className="flex items-start gap-2.5 text-sm text-text-secondary"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Pathologies Treated */}
      <section className="bg-bg-secondary py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold text-text-primary sm:text-3xl">
              {dict.specialtiesPage.pathologiesTitle}
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              {dict.specialtiesPage.pathologiesSubtitle}
            </p>
          </div>

          <div
            className="mt-8 flex flex-wrap gap-2"
            role="group"
            aria-label={dict.specialtiesPage.pathologiesTitle}
          >
            {filterButtons.map((btn) => (
              <button
                key={btn.key}
                type="button"
                onClick={() => setSelectedCategory(btn.key)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm cursor-pointer ${
                  selectedCategory === btn.key
                    ? "bg-accent text-accent-foreground"
                    : "border border-border bg-surface text-text-secondary hover:bg-bg-soft hover:text-text-primary"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
            {filteredPathologies.map((item) => (
              <article
                key={item.id}
                className="border-b border-border py-5"
              >
                <h3 className="font-heading text-base font-bold text-text-primary">
                  {item.name[locale]}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  {item.summary[locale]}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-accent/25 bg-bg-soft p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
            <div>
              <h3 className="font-heading text-xl font-bold text-text-primary">
                {dict.home.cta.title}
              </h3>
              <p className="mt-1 text-sm text-text-secondary sm:text-base">{dict.home.cta.text}</p>
            </div>
            <div className="mt-4 sm:mt-0 shrink-0">
              <WhatsAppCTA locale={locale} label={dict.whatsapp.ctaContact} variant="primary" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
