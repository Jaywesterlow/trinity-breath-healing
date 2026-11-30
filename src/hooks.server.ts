import type { Handle } from '@sveltejs/kit';
import { LANG_TAG, localeOfPath } from '$lib/i18n';

/** html[lang] follows the URL: `nl` for Dutch pages, `en` under /en. */
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) =>
			html.replace('%lang%', LANG_TAG[localeOfPath(event.url.pathname)])
	});
