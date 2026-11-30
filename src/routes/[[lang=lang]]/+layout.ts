import type { LayoutLoad } from './$types';
import { loadLocale, localeFromParam } from '$lib/i18n';

/** Every page below is served twice: Dutch at `/…`, English at `/en/…`. */
export const load: LayoutLoad = async ({ params }) => {
	const locale = localeFromParam(params.lang);
	await loadLocale(locale);
	return { locale };
};
