import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { isValidLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { getRoutePath } from "@/lib/i18n/routes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SpecialtiesView } from "@/components/specialties/SpecialtiesView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildPageMetadata(locale, "specialties");
}

export default async function SpecialtiesEnPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  if (locale === "fr") redirect(getRoutePath("specialties", "fr"));

  return <SpecialtiesView locale={locale} dict={getDictionary(locale)} />;
}
