import { notFound } from "next/navigation";
import { isValidLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";
import { MedicalJsonLd } from "@/components/shared/MedicalJsonLd";
import { HtmlLangSync } from "@/components/shared/HtmlLangSync";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;

  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  return (
    <div className="flex min-h-screen flex-col">
      <HtmlLangSync locale={locale} />
      <MedicalJsonLd locale={locale} />
      <Header locale={locale} dict={dict} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} dict={dict} />
      <WhatsAppCTA locale={locale} label={dict.whatsapp.floatingLabel} variant="floating" />
    </div>
  );
}
