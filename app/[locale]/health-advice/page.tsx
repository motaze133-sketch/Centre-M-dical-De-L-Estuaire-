import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { isValidLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { getRoutePath } from "@/lib/i18n/routes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { AdviceView } from "@/components/advice/AdviceView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildPageMetadata(locale, "advice");
}

export default async function AdviceEnPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  if (locale === "fr") redirect(getRoutePath("advice", "fr"));

  return <AdviceView locale={locale} dict={getDictionary(locale)} />;
}
