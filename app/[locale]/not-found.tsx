import Link from "next/link";
import { getDictionary } from "@/lib/i18n/getDictionary";

export default function LocaleNotFound() {
  const frDict = getDictionary("fr");

  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-heading text-6xl font-bold text-accent">{frDict.notFound.code}</p>
      <h1 className="mt-4 font-heading text-2xl font-bold text-text-primary sm:text-3xl">
        {frDict.notFound.title} / Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-text-secondary">
        {frDict.notFound.description}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/fr"
          className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
        >
          Accueil (FR)
        </Link>
        <Link
          href="/en"
          className="rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-bg-soft"
        >
          Home (EN)
        </Link>
      </div>
    </section>
  );
}
