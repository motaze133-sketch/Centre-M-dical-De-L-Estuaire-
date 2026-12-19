import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  Microscope,
  Phone,
  Shield,
  Stethoscope,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/getDictionary";
import { getRoutePath } from "@/lib/i18n/routes";
import { centerInfo } from "@/data/center";
import { specialties, type SpecialtyItem } from "@/data/specialties";
import { examinations } from "@/data/examinations";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";
import { FadeIn } from "@/components/shared/FadeIn";

interface HomeViewProps {
  locale: Locale;
  dict: Dictionary;
}

function SpecialtyIcon({ icon }: { icon: SpecialtyItem["icon"] }) {
  const cls = "h-5 w-5 text-accent";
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

export function HomeView({ locale, dict }: HomeViewProps) {
  const featuredExams = examinations.filter((exam) => exam.featuredOnHome);

  return (
    <>
      {/* SECTION 2: HERO — Editorial Institutional Composition */}
      <section className="border-b border-border bg-bg-primary">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 border-l-2 border-accent pl-3 text-xs font-semibold uppercase tracking-wider text-accent-dark dark:text-accent">
              <span>{dict.home.hero.badge}</span>
              <span aria-hidden="true">·</span>
              <span>{dict.brand.location}</span>
            </p>

            <h1 className="mt-5 font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              {dict.home.hero.title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {dict.home.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppCTA locale={locale} label={dict.home.hero.primaryCta} variant="primary" />
              <Link
                href={getRoutePath("specialties", locale)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent/50 hover:bg-bg-soft sm:text-base"
              >
                <span>{dict.home.hero.secondaryCta}</span>
                <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs text-text-secondary sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 sm:text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{dict.home.hero.trustAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{dict.home.hero.trustHours}</span>
              </div>
            </div>
          </div>

          {/* Right column: Structured Institutional Fact Sheet */}
          <div className="lg:col-span-5">
            <aside className="rounded-xl border border-border bg-bg-secondary p-6 sm:p-7">
              <div className="flex items-center gap-4 border-b border-border pb-5">
                <div className="relative h-13 w-13 shrink-0 overflow-hidden rounded-lg bg-white p-1 ring-1 ring-border">
                  <Image
                    src={centerInfo.logo}
                    alt={dict.brand.name}
                    width={52}
                    height={52}
                    className="h-full w-full object-contain"
                    priority
                  />
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-text-primary">
                    {dict.brand.name}
                  </p>
                  <p className="text-xs text-text-secondary">{centerInfo.legalName}</p>
                </div>
              </div>

              <dl className="mt-5 divide-y divide-border text-sm">
                <div className="py-3">
                  <dt className="text-xs font-medium text-text-secondary">
                    {dict.founder.specialtyLabel}
                  </dt>
                  <dd className="mt-0.5 font-medium text-text-primary">{dict.brand.tagline}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs font-medium text-text-secondary">
                    {dict.home.founder.eyebrow}
                  </dt>
                  <dd className="mt-0.5 font-medium text-text-primary">
                    {centerInfo.founder.name} — {centerInfo.founder.role[locale]}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs font-medium text-text-secondary">
                    {dict.home.quickContact.phoneLabel}
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={centerInfo.phoneHref}
                      className="font-semibold text-accent hover:underline"
                    >
                      {centerInfo.phone}
                    </a>
                  </dd>
                </div>
                <div className="pt-3">
                  <dt className="text-xs font-medium text-text-secondary">
                    {dict.home.quickContact.addressLabel}
                  </dt>
                  <dd className="mt-0.5 font-medium text-text-primary">
                    {centerInfo.address.full[locale]}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 3: QUICK PRESENTATION — Asymmetric Editorial + Hairline List */}
      <section className="border-b border-border bg-bg-secondary py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <FadeIn className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              {dict.home.overview.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
              {dict.home.overview.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">
              {dict.home.overview.description}
            </p>
            <div className="mt-6">
              <Link
                href={getRoutePath("about", locale)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
              >
                <span>{dict.nav.about}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <div className="lg:col-span-7">
            <div className="divide-y divide-border border-y border-border">
              {dict.home.overview.pillars.map((pillar, idx) => (
                <FadeIn key={pillar.title} delay={idx * 0.04}>
                  <div className="flex items-start gap-5 py-5">
                    <span className="mt-0.5 font-heading text-sm font-bold text-accent">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-text-primary">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SPECIALTIES — 2x2 Architectural Grid */}
      <section className="border-b border-border bg-bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {dict.home.specialties.eyebrow}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                  {dict.home.specialties.title}
                </h2>
                <p className="mt-3 text-base text-text-secondary">
                  {dict.home.specialties.subtitle}
                </p>
              </div>
              <Link
                href={getRoutePath("specialties", locale)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
              >
                <span>{dict.home.specialties.viewAll}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {specialties.map((spec, idx) => (
              <FadeIn key={spec.id} delay={idx * 0.04}>
                <article className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/50">
                  <div>
                    <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-bg-secondary">
                      <Image
                        src={spec.image}
                        alt={spec.imageAlt[locale]}
                        width={640}
                        height={360}
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 580px"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center gap-3">
                        <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-bg-soft">
                          <SpecialtyIcon icon={spec.icon} />
                        </div>
                        <h3 className="font-heading text-lg font-bold text-text-primary">
                          {spec.title[locale]}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                        {spec.shortDescription[locale]}
                      </p>
                      <Link
                        href={`${getRoutePath("specialties", locale)}#${spec.id}`}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                      >
                        <span>{dict.home.specialties.learnMore}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: SPECIALIZED EXAMINATIONS — Structured Clinical Directory */}
      <section className="border-b border-border bg-bg-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {dict.home.examinations.eyebrow}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                  {dict.home.examinations.title}
                </h2>
                <p className="mt-3 text-base text-text-secondary">
                  {dict.home.examinations.subtitle}
                </p>
              </div>
              <Link
                href={getRoutePath("examinations", locale)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
              >
                <span>{dict.home.examinations.viewAll}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <div className="mt-10 grid gap-x-10 md:grid-cols-2">
            {featuredExams.map((exam, idx) => (
              <FadeIn key={exam.id} delay={idx * 0.03}>
                <article className="flex items-start gap-4 border-b border-border py-5 sm:gap-5">
                  <div className="w-24 shrink-0 overflow-hidden rounded-lg border border-border bg-surface sm:w-28">
                    <Image
                      src={exam.image}
                      alt={exam.imageAlt[locale]}
                      width={224}
                      height={126}
                      sizes="112px"
                      className="aspect-video h-auto w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-base font-bold text-text-primary sm:text-lg">
                      {exam.name[locale]}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                      {exam.shortSummary[locale]}
                    </p>
                    <Link
                      href={`${getRoutePath("examinations", locale)}#${exam.id}`}
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline sm:text-sm"
                    >
                      <span>{dict.home.examinations.learnMore}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: FOUNDER PRESENTATION */}
      <section className="border-b border-border bg-bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <FadeIn className="lg:col-span-5">
              <figure className="mx-auto w-full max-w-sm">
                <div className="overflow-hidden rounded-xl border border-border bg-bg-secondary">
                  <Image
                    src={centerInfo.founder.image}
                    alt={dict.home.founder.imageAlt}
                    width={445}
                    height={366}
                    sizes="(max-width: 1024px) 90vw, 384px"
                    className="h-auto w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between border-t border-border pt-2.5 text-xs text-text-secondary">
                  <span className="font-semibold text-text-primary">{centerInfo.founder.name}</span>
                  <span>{centerInfo.founder.specialty[locale]}</span>
                </figcaption>
              </figure>
            </FadeIn>

            <FadeIn className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                {dict.home.founder.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                {dict.home.founder.title}
              </h2>

              <p className="mt-4 text-sm font-medium text-text-primary sm:text-base">
                {centerInfo.founder.name} · {centerInfo.founder.role[locale]} ·{" "}
                <span className="text-accent">{centerInfo.founder.specialty[locale]}</span>
              </p>

              <p className="mt-4 text-base leading-relaxed text-text-secondary">
                {dict.home.founder.bio}
              </p>

              <div className="mt-7">
                <Link
                  href={getRoutePath("founder", locale)}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:border-accent/50 hover:bg-bg-soft"
                >
                  <span>{dict.home.founder.cta}</span>
                  <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY CHOOSE THE CENTER — Editorial + Structured List */}
      <section className="border-b border-border bg-bg-secondary py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <FadeIn className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              {dict.home.whyUs.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
              {dict.home.whyUs.title}
            </h2>
          </FadeIn>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border border-y border-border">
              {dict.home.whyUs.items.map((item, idx) => (
                <FadeIn key={item.title} delay={idx * 0.03}>
                  <div className="flex items-start gap-4 py-5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-heading text-base font-bold text-text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: CALL TO ACTION */}
      <section className="border-b border-border bg-bg-soft py-14 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
              {dict.home.cta.title}
            </h2>
            <p className="mt-2 text-base text-text-secondary">{dict.home.cta.text}</p>
          </div>
          <WhatsAppCTA locale={locale} label={dict.home.cta.button} variant="primary" />
        </div>
      </section>

      {/* SECTION 9: QUICK CONTACT — 3-Column Practical Block */}
      <section className="bg-bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {dict.home.quickContact.eyebrow}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                  {dict.home.quickContact.title}
                </h2>
              </div>
              <Link
                href={getRoutePath("contact", locale)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
              >
                <span>{dict.home.quickContact.fullContact}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <div className="mt-10 grid divide-y divide-border rounded-xl border border-border bg-surface lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {/* Address */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="font-heading text-sm font-bold text-text-primary">
                  {dict.home.quickContact.addressLabel}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {centerInfo.address.full[locale]}
              </p>
              <a
                href={centerInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
              >
                <span>{dict.home.quickContact.openMaps}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Hours */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="font-heading text-sm font-bold text-text-primary">
                  {dict.home.quickContact.hoursLabel}
                </h3>
              </div>
              <ul className="mt-3 space-y-1.5 text-sm text-text-secondary">
                <li>
                  {locale === "fr" ? "Lun – Ven : 08h00 – 17h00" : "Mon – Fri: 08:00 – 17:00"}
                </li>
                <li>{locale === "fr" ? "Samedi : 08h00 – 12h30" : "Saturday: 08:00 – 12:30"}</li>
                <li>{locale === "fr" ? "Dimanche : non renseigné" : "Sunday: not specified"}</li>
              </ul>
            </div>

            {/* Phone & Payment */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="font-heading text-sm font-bold text-text-primary">
                  {dict.home.quickContact.phoneLabel}
                </h3>
              </div>
              <a
                href={centerInfo.phoneHref}
                className="mt-3 block text-base font-semibold text-text-primary hover:text-accent"
              >
                {centerInfo.phone}
              </a>

              <div className="mt-4 flex items-center gap-2 border-t border-border pt-4">
                <CreditCard className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-text-primary">
                  {dict.home.quickContact.paymentsLabel}
                </h4>
              </div>
              <p className="mt-1.5 text-sm text-text-secondary">
                {centerInfo.paymentMethods.map((m) => m.label[locale]).join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
