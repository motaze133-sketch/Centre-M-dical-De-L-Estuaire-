import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import type { Locale } from "./config";

export type Dictionary = typeof fr;

const dictionaries: Record<Locale, Dictionary> = {
  fr,
  en,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.fr;
}
