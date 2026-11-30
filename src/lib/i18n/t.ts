/**
 * The component-side helpers. They read the locale from the current route
 * (`/en/...` or not), so a component needs no prop to know its language.
 * Load functions have no `page`; they call `translate(localeFromParam(params.lang), …)`.
 */
import { page } from '$app/state';
import { localeFromParam, localePath, translate, type Locale, type Vars } from './index';

export function locale(): Locale {
	return localeFromParam(page.params.lang);
}

/** Translate Dutch source text into the page's language. */
export function t(key: string, vars?: Vars): string {
	return translate(locale(), key, vars);
}

/** An internal link in the page's language: `/contact` -> `/en/contact` on English pages. */
export function lhref(path: string): string {
	return localePath(path, locale());
}

/**
 * For translated HTML strings ({@html}): prefixes internal hrefs so links stay in
 * the page's language. Only page paths; files (`/fonts/…`, `/_app/…`) are absent
 * from copy.
 */
export function th(key: string, vars?: Vars): string {
	const l = locale();
	const s = translate(l, key, vars);
	return l === 'nl' ? s : s.replace(/href="(\/[^"]*)"/g, (_m, p: string) => `href="${localePath(p, l)}"`);
}
