"use client";

import { useState } from "react";
import { BookOpen, CheckCircle2, Clock, Info } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/getDictionary";
import {
  adviceArticles,
  adviceCategories,
  type AdviceCategoryKey,
} from "@/data/advice";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

interface AdviceViewProps {
  locale: Locale;
  dict: Dictionary;
}

export function AdviceView({ locale, dict }: AdviceViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | AdviceCategoryKey>("all");

  const filteredArticles =
    selectedCategory === "all"
      ? adviceArticles
      : adviceArticles.filter((a) => a.category === selectedCategory);

  return (
    <div className="bg-bg-primary">
      {/* Header */}
      <section className="border-b border-border bg-bg-secondary py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            {dict.advicePage.eyebrow}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {dict.advicePage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {dict.advicePage.subtitle}
          </p>
        </div>
      </section>

      {/* Categories & Articles */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label={dict.advicePage.title}>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-accent text-accent-foreground"
                  : "border border-border bg-surface text-text-secondary hover:bg-bg-soft hover:text-text-primary"
              }`}
            >
              {dict.advicePage.allCategories}
            </button>
            {adviceCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-accent text-accent-foreground"
                    : "border border-border bg-surface text-text-secondary hover:bg-bg-soft hover:text-text-primary"
                }`}
              >
                {cat.label[locale]}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {filteredArticles.map((article) => {
              const catLabel =
                adviceCategories.find((c) => c.id === article.category)?.label[locale] ?? "";
              return (
                <article
                  key={article.id}
                  className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-bg-soft px-3 py-1 text-xs font-semibold text-accent-dark dark:text-accent">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        {catLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.readTime[locale]}
                      </span>
                    </div>

                    <h2 className="mt-4 font-heading text-xl font-bold text-text-primary">
                      {article.title[locale]}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
                      {article.summary[locale]}
                    </p>

                    <div className="mt-5 rounded-2xl bg-bg-secondary p-5">
                      <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-text-primary">
                        {dict.advicePage.keyPointsLabel}
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {article.keyPoints[locale].map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-text-secondary"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-border bg-bg-secondary p-5 text-sm text-text-secondary">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <p>{dict.advicePage.disclaimer}</p>
          </div>

          <div className="mt-8 rounded-xl border border-accent/25 bg-bg-soft p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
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
