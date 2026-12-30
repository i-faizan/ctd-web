import type { TranslatedLocale } from "./routes";
import fr from "./fr.json";
import es from "./es.json";
import de from "./de.json";
import zh from "./zh.json";
import ar from "./ar.json";
import ja from "./ja.json";
export type Dictionary = typeof fr;
export const dictionaries:Record<TranslatedLocale,Dictionary>={fr,es,de,zh,ar,ja};
export function dictionary(locale:TranslatedLocale):Dictionary{return dictionaries[locale];}
