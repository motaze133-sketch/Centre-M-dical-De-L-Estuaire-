import { Clock, CreditCard, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/getDictionary";
import { centerInfo } from "@/data/center";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

interface ContactViewProps {
  locale: Locale;
  dict: Dictionary;
}

export function ContactView({ locale, dict }: ContactViewProps) {
  return (
    <div className="bg-bg-primary">
      {/* Header */}
      <section className="border-b border-border bg-bg-secondary py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            {dict.contactPage.eyebrow}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {dict.contactPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {dict.contactPage.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column: WhatsApp + Coordinates */}
          <div className="space-y-6 lg:col-span-5">
            {/* WhatsApp Highlight */}
            <div className="rounded-xl border border-accent/30 bg-bg-soft p-6 sm:p-8">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-xl font-bold text-text-primary">
                {dict.contactPage.whatsappCardTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {dict.contactPage.whatsappCardText}
              </p>
              <div className="mt-6">
                <WhatsAppCTA
                  locale={locale}
                  label={dict.whatsapp.ctaContact}
                  variant="primary"
                  className="w-full"
                />
              </div>
            </div>

            {/* Phone & Address */}
            <div className="rounded-xl border border-border bg-surface p-6 space-y-6">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h3 className="font-heading text-sm font-bold text-text-primary">
                    {dict.contactPage.phoneCardTitle}
                  </h3>
                  <a
                    href={centerInfo.phoneHref}
                    className="mt-1 block text-base font-semibold text-accent hover:underline"
                  >
                    {centerInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-border pt-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h3 className="font-heading text-sm font-bold text-text-primary">
                    {dict.contactPage.addressCardTitle}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    {centerInfo.address.full[locale]}
                  </p>
                  <a
                    href={centerInfo.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-border bg-bg-secondary px-4 py-2 text-xs font-semibold text-text-primary transition-colors hover:border-accent/50 hover:bg-bg-soft"
                  >
                    <span>{dict.contactPage.openMaps}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-accent" aria-hidden="true" />
                <h3 className="font-heading text-base font-bold text-text-primary">
                  {dict.contactPage.hoursCardTitle}
                </h3>
              </div>
              <dl className="mt-4 divide-y divide-border text-sm">
                {centerInfo.hours.map((item) => (
                  <div key={item.day.en} className="flex items-center justify-between py-2.5">
                    <dt className="font-medium text-text-primary">{item.day[locale]}</dt>
                    <dd
                      className={
                        item.isOpen ? "font-medium text-accent" : "text-text-secondary"
                      }
                    >
                      {item.hours[locale]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Payment methods */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="flex items-center gap-2.5">
                <CreditCard className="h-5 w-5 text-accent" aria-hidden="true" />
                <h3 className="font-heading text-base font-bold text-text-primary">
                  {dict.contactPage.paymentsCardTitle}
                </h3>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {centerInfo.paymentMethods.map((method) => (
                  <li
                    key={method.id}
                    className="rounded-xl border border-border bg-bg-secondary px-3.5 py-2.5 text-sm font-medium text-text-primary"
                  >
                    {method.label[locale]}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-text-secondary">{dict.contactPage.paymentsNote}</p>
            </div>

            <SocialLinks
              locale={locale}
              title={dict.footer.socialTitle}
              comingSoonLabel={dict.footer.socialComingSoon}
              variant="contact"
            />
          </div>

          {/* Right Column: Google Maps */}
          <div className="lg:col-span-7">
            <div className="sticky top-24 overflow-hidden rounded-xl border border-border bg-surface">
              <div className="border-b border-border bg-bg-secondary px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-base font-bold text-text-primary">
                    {dict.contactPage.mapTitle}
                  </h2>
                  <p className="text-xs text-text-secondary">{centerInfo.address.full[locale]}</p>
                </div>
                <a
                  href={centerInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
                >
                  <span>{dict.contactPage.openMaps}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="aspect-[4/3] w-full lg:aspect-[16/13]">
                <iframe
                  title={dict.contactPage.mapTitle}
                  src={centerInfo.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
