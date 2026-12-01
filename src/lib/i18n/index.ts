/**
 * Translations: Dutch is the source language, English is the translation.
 *
 * The dictionaries are JSON (`nl.json`, `en.json`) keyed by the Dutch source text,
 * gettext-style: the Dutch copy stays readable in the components where it is used,
 * and `en.json` maps each Dutch string to its English version. `nl.json` is the
 * place for Dutch overrides and stays empty while the source text is the Dutch.
 *
 * URLs: Dutch has no prefix (`/werkwijze`), English lives under `/en`
 * (`/en/werkwijze`), the same slugs, so every page has exactly one counterpart and
 * hreflang can pair them without a lookup table.
 *
 * A key with no English entry falls back to the Dutch text. With
 * `VITE_I18N_STRICT=1` (CI and `npm run audit:i18n`) it renders as ⟦key⟧ instead,
 * so a build can be checked for untranslated text.
 *
 * English is loaded only on English pages (`loadLocale`, awaited in the
 * [[lang]] layout), so Dutch visitors never download it.
 */
import nl from './nl.json';

export type Locale = 'nl' | 'en';
export const LOCALES: readonly Locale[] = ['nl', 'en'];
export const DEFAULT_LOCALE: Locale = 'nl';

/** BCP 47 for html[lang] and hreflang. */
export const LANG_TAG: Record<Locale, string> = { nl: 'nl', en: 'en' };
export const OG_LOCALE: Record<Locale, string> = { nl: 'nl_NL', en: 'en_GB' };

type Dict = Record<string, string>;
const dicts: Partial<Record<Locale, Dict>> = { nl: nl as Dict };
/** Values already in the target language, so translating twice is harmless
    (a leaf component may translate a label its parent already translated). */
const done: Partial<Record<Locale, Set<string>>> = {};

const STRICT = import.meta.env.VITE_I18N_STRICT === '1';

export async function loadLocale(locale: Locale): Promise<void> {
	if (locale === 'en' && !dicts.en) {
		dicts.en = (await import('./en.json')).default as Dict;
		done.en = new Set(Object.values(dicts.en));
	}
}

export type Vars = Record<string, string | number>;

function interpolate(s: string, vars?: Vars): string {
	if (!vars) return s;
	return s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/** Translate only when the dictionary has the string (single lowercase words may be ids). */
export function translateIfKnown(locale: Locale, key: string): string {
	if (locale === 'nl') return key;
	return dicts[locale]?.[key] ?? key;
}

/** Translate a Dutch source string into `locale`. */
export function translate(locale: Locale, key: string, vars?: Vars): string {
	if (!key) return key;
	const dict = dicts[locale];
	let s = dict?.[key];
	if (s === undefined && done[locale]?.has(key)) s = key;
	if (s === undefined) {
		s = locale !== 'nl' && STRICT ? `⟦${key}⟧` : key;
	}
	return interpolate(s, vars);
}

export function isLocale(v: unknown): v is Locale {
	return v === 'nl' || v === 'en';
}

export function localeFromParam(lang: string | undefined): Locale {
	return lang === 'en' ? 'en' : 'nl';
}

/** The locale a pathname belongs to. */
export function localeOfPath(pathname: string): Locale {
	return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'nl';
}

/** `/en/werkwijze` -> `/werkwijze`; Dutch paths pass through. */
export function stripLocale(pathname: string): string {
	if (pathname === '/en') return '/';
	return pathname.startsWith('/en/') ? pathname.slice(3) : pathname;
}

/** `/werkwijze` -> `/en/werkwijze` for English. Hashes and queries are kept. */
export function localePath(path: string, locale: Locale): string {
	if (locale === 'nl' || !path.startsWith('/') || path.startsWith('//')) return path;
	if (localeOfPath(path.split(/[?#]/)[0]!) === 'en') return path; // already English
	if (path === '/' || path.startsWith('/#') || path.startsWith('/?')) return '/en' + path.slice(1);
	return '/en' + path;
}
