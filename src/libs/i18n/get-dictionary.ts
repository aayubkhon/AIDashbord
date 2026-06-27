import { Locale, type Dictionary } from "@/libs/types/i18n.types";
import { uz } from "./dictionaries/uz";
import { en } from "./dictionaries/en";
import { ko } from "./dictionaries/ko";

const DICTIONARIES: Record<Locale, Dictionary> = {
  [Locale.Uz]: uz,
  [Locale.En]: en,
  [Locale.Ko]: ko,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
