import Link from "next/link";
import { getDictionary } from "@/lib/i18n/getDictionary";

export default function GlobalNotFound() {
  const dict = getDictionary("fr");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg-primary px-4 text-center">
      <p className="font-heading text-6xl font-bold text-accent">{dict.notFound.code}</p>
      <h1 className="mt-4 font-heading text-2xl font-bold text-text-primary sm:text-3xl">
        {dict.notFound.title}
      </h1>
      <p className="mt-2 max-w-md text-sm text-text-secondary">{dict.notFound.description}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/fr"
          className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
        >
          {dict.notFound.backHome} (FR)
        </Link>
        <Link
          href="/en"
          className="rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-bg-soft"
        >
          Back to Home (EN)
        </Link>
      </div>
    </main>
  );
}
