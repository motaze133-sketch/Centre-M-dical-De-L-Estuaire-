import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/getDictionary";
import { getRoutePath, type RouteKey } from "@/lib/i18n/routes";
import { centerInfo } from "@/data/center";
import { specialties } from "@/data/specialties";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

const footerNav: { key: RouteKey; labelKey: keyof Dictionary["nav"] }[] = [
  { key: "home", labelKey: "home" },
  { key: "about", labelKey: "about" },
  { key: "specialties", labelKey: "specialties" },
  { key: "examinations", labelKey: "examinations" },
  { key: "founder", labelKey: "founder" },
  { key: "advice", labelKey: "advice" },
  { key: "contact", labelKey: "contact" },
];

export function Footer({ locale, dict }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg-secondary text-text-primary">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href={getRoutePath("home", locale)} className="inline-flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white p-0.5 ring-1 ring-border">
                <Image
                  src={centerInfo.logo}
                  alt={dict.brand.name}
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-heading text-base font-bold text-text-primary">
                  {dict.brand.name}
                </p>
                <p className="text-xs text-text-secondary">{centerInfo.legalName}</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-text-secondary">{dict.footer.description}</p>
            <WhatsAppCTA
              locale={locale}
              label={dict.whatsapp.ctaContact}
              variant="secondary"
              className="w-full sm:w-auto"
            />
          </div>

          {/* Navigation */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-text-primary">
              {dict.footer.navTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerNav.map((item) => (
                <li key={item.key}>
                  <Link
                    href={getRoutePath(item.key, locale)}
                    className="text-text-secondary transition-colors hover:text-accent"
                  >
                    {dict.nav[item.labelKey]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-text-primary">
              {dict.footer.specialtiesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {specialties.map((spec) => (
                <li key={spec.id}>
                  <Link
                    href={`${getRoutePath("specialties", locale)}#${spec.id}`}
                    className="text-text-secondary transition-colors hover:text-accent"
                  >
                    {spec.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-text-primary">
              {dict.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-text-secondary">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{centerInfo.address.full[locale]}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={centerInfo.phoneHref}
                  className="font-medium text-text-primary transition-colors hover:text-accent"
                >
                  {centerInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div className="space-y-0.5">
                  <p>{dict.home.hero.trustHours}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-8">
          <SocialLinks
            locale={locale}
            title={dict.footer.socialTitle}
            comingSoonLabel={dict.footer.socialComingSoon}
            variant="footer"
          />
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-text-secondary sm:flex-row">
          <p>
            © {currentYear} {dict.brand.name} ({centerInfo.legalName}). {dict.footer.copyright}
          </p>
          <p>{centerInfo.address.full[locale]}</p>
        </div>
      </div>
    </footer>
  );
}
