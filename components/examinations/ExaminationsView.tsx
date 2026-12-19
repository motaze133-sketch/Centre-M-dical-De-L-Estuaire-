"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Info } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/getDictionary";
import { examinations, type ExaminationItem } from "@/data/examinations";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

interface ExaminationsViewProps {
  locale: Locale;
  dict: Dictionary;
}

type ExamFilter = "all" | ExaminationItem["category"];

export function ExaminationsView({ locale, dict }: ExaminationsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<ExamFilter>("all");
  const [openExamId, setOpenExamId] = useState<string>(examinations[0].id);

  const filteredExams =
    selectedCategory === "all"
      ? examinations
      : examinations.filter((e) => e.category === selectedCategory);

  const filterButtons: { key: ExamFilter; label: string }[] = [
    { key: "all", label: dict.examinationsPage.categories.all },
    { key: "endoscopy", label: dict.examinationsPage.categories.endoscopy },
    { key: "imaging", label: dict.examinationsPage.categories.imaging },
    { key: "functional", label: dict.examinationsPage.categories.functional },
    { key: "therapeutic", label: dict.examinationsPage.categories.therapeutic },
  ];

  const getExamWhatsAppMessage = (examName: string) =>
    locale === "fr"
      ? `Bonjour, je souhaite prendre un rendez-vous au Centre Médical de l'Estuaire pour l'examen suivant : ${examName}. Pourriez-vous m'indiquer les disponibilités et les modalités de préparation ?`
      : `Hello, I would like to book an appointment at the Estuaire Medical Center for the following examination: ${examName}. Could you please provide information about availability and preparation?`;

  return (
    <div className="bg-bg-primary">
      {/* Header */}
      <section className="border-b border-border bg-bg-secondary py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            {dict.examinationsPage.eyebrow}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {dict.examinationsPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {dict.examinationsPage.subtitle}
          </p>
        </div>
      </section>

      {/* Filter & Exams List */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label={dict.examinationsPage.title}>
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

          <div className="mt-8 space-y-4">
            {filteredExams.map((exam, index) => {
              const isOpen = openExamId === exam.id;
              return (
                <article
                  key={exam.id}
                  id={exam.id}
                  className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-surface transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenExamId(isOpen ? "" : exam.id)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-bg-secondary/60 cursor-pointer"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="hidden w-20 shrink-0 overflow-hidden rounded-lg border border-border bg-bg-secondary sm:block">
                        <Image
                          src={exam.image}
                          alt={exam.imageAlt[locale]}
                          width={160}
                          height={90}
                          sizes="80px"
                          className="aspect-video h-auto w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-bg-soft font-heading text-xs font-bold text-accent-dark dark:text-accent">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <h2 className="font-heading text-lg font-bold text-text-primary sm:text-xl">
                            {exam.name[locale]}
                          </h2>
                        </div>
                        <p className="mt-1.5 text-sm text-text-secondary">
                          {exam.shortSummary[locale]}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-text-secondary transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-accent" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-border bg-bg-secondary/40 p-6 sm:p-8">
                      <div className="mb-6 overflow-hidden rounded-lg border border-border bg-surface sm:max-w-md">
                        <Image
                          src={exam.image}
                          alt={exam.imageAlt[locale]}
                          width={640}
                          height={360}
                          sizes="(max-width: 640px) 100vw, 448px"
                          className="aspect-video h-auto w-full object-cover"
                        />
                      </div>
                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-accent">
                            {dict.examinationsPage.sections.definition}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                            {exam.definition[locale]}
                          </p>
                        </div>

                        <div>
                          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-accent">
                            {dict.examinationsPage.sections.objective}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                            {exam.objective[locale]}
                          </p>
                        </div>

                        <div>
                          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-accent">
                            {dict.examinationsPage.sections.indications}
                          </h3>
                          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-text-secondary">
                            {exam.indications[locale].map((ind) => (
                              <li key={ind}>{ind}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-accent">
                            {dict.examinationsPage.sections.procedure}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                            {exam.procedure[locale]}
                          </p>
                        </div>

                        <div>
                          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-accent">
                            {dict.examinationsPage.sections.preparation}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                            {exam.preparation[locale]}
                          </p>
                        </div>

                        <div>
                          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-accent">
                            {dict.examinationsPage.sections.postExam}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                            {exam.postExam[locale]}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-border pt-6">
                        <WhatsAppCTA
                          locale={locale}
                          label={dict.whatsapp.ctaExam}
                          customMessage={getExamWhatsAppMessage(exam.name[locale])}
                          variant="primary"
                        />
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-border bg-bg-secondary p-5 text-sm text-text-secondary">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <p>{dict.examinationsPage.disclaimer}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
