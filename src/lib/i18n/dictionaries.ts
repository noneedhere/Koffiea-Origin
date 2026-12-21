import idMessages from "@/messages/id.json";
import enMessages from "@/messages/en.json";
import type { Locale } from "./config";

export type Dictionary = typeof idMessages;

const dictionaries: Record<Locale, Dictionary> = {
  id: idMessages,
  en: enMessages,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
