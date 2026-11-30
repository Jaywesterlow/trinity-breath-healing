/**
 * The component-side helpers. They read the locale from the current route
 * (`/en/...` or not), so a component needs no prop to know its language.
 * Load functions have no `page`; they call `translate(localeFromParam(params.lang), …)`.
 */
import { page } from '$app/state';
import {
	localeFromParam,
	localePath,
	translate,
	translateIfKnown,
	type Locale,
	type Vars
} from './index';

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
	return l === 'nl'
		? s
		: s.replace(/href="(\/[^"]*)"/g, (_m, p: string) => `href="${localePath(p, l)}"`);
}

/** Keys whose values are identifiers, not copy. */
const NOT_COPY =
	/^(slug|href|path|id|key|src|srcset|image|img|icon|url|email|phone|phoneDisplay|kvk|vatId|date|datum|start|end|lang|locale|type|variant|tone|art|paint|kind|anchor|hash|name_en|postalCode|street|city|vat|iso|code|duration_iso|currency)$/;

/**
 * Translate every piece of copy in a content object (BRAND.services, the FAQ,
 * price rows …) for the page's language. Identifiers (slugs, paths, phone
 * numbers, dates) are left alone by key and by shape.
 */
export function tx<T>(value: T): T {
	const l = locale();
	if (l === 'nl') return value;
	return deep(value, null) as T;
	function deep(v: unknown, key: string | null): unknown {
		if (typeof v === 'string') {
			if (key && NOT_COPY.test(key)) return v;
			if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v)) return translateIfKnown(l, v); // an id, or a lowercase word
			if (
				!/[A-Za-zÀ-ÿ]{2,}/.test(v) ||
				/^(\/|https?:|mailto:|tel:|#)/.test(v) ||
				(/@/.test(v) && !/\s/.test(v))
			)
				return v;
			return translate(l, v);
		}
		if (Array.isArray(v)) return v.map((x) => deep(x, key));
		if (v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype) {
			const out: Record<string, unknown> = {};
			for (const [k, x] of Object.entries(v)) out[k] = deep(x, k);
			return out;
		}
		return v;
	}
}
