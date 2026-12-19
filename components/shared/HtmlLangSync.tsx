"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n/config";

export function HtmlLangSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem("cme-locale", locale);
    } catch {
      // Ignore storage errors
    }
  }, [locale]);

  return null;
}
