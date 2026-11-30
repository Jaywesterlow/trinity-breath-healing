<script lang="ts">
	/**
	 * <JsonLd graph={...} /> — Single mount point for JSON-LD emission on every page.
	 * Mounted ONCE in src/routes/+layout.svelte. Never mounted in individual routes.
	 * (Pitfall #6: one <script type="application/ld+json"> per page — never two)
	 *
	 * SCH-01: emits @graph composed by buildGraph() in +page.ts load()
	 * T-00-jsonld defense in depth: escapes </script in serialized JSON before {@html}
	 *   - Source data is schema-dts typed — no untrusted strings at this stage
	 *   - .replace(/<\/script/gi, '<\\/script') prevents </script injection in JSON values
	 *   - Test 2 (jsonld.test.ts) verifies this escape fires when malicious string in graph
	 */
	import type { AnyNode } from '$lib/schema/buildGraph';
	import { locale } from '$lib/i18n/t';
	import { localePath, translate } from '$lib/i18n';
	import { SITE_URL } from '$lib/seo/defaults';

	let { graph }: { graph: AnyNode[] } = $props();

	/* English pages get the same graph in English: copy translated, and the
	   page-level nodes (WebPage, breadcrumbs, FAQ) pointing at the /en URLs. The
	   entities themselves (organisation, practitioner, services) keep their @id,
	   so both languages describe the same things. */
	const KEEP =
		/^(@\w+|url|item|sameAs|email|telephone|image|logo|priceCurrency|price|inLanguage|postalCode|addressCountry|identifier|vatID|taxID|duns|startDate|endDate|datePublished|dateModified)$/;
	const PAGE_TYPES = new Set([
		'WebPage',
		'BreadcrumbList',
		'ListItem',
		'FAQPage',
		'ContactPage',
		'AboutPage',
		'CollectionPage'
	]);
	const enUrl = (u: string) =>
		u.startsWith(SITE_URL + '/') && !u.includes('#')
			? SITE_URL + localePath(u.slice(SITE_URL.length), 'en')
			: u;

	function toEnglish(v: unknown, key: string | null, pageNode: boolean): unknown {
		if (typeof v === 'string') {
			if ((key === 'url' || key === 'item') && pageNode) return enUrl(v);
			if (key && KEEP.test(key)) return v;
			if (!/[A-Za-zÀ-ÿ]{2,}/.test(v) || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v) || /^https?:/.test(v))
				return v;
			return translate('en', v);
		}
		if (Array.isArray(v)) return v.map((x) => toEnglish(x, key, pageNode));
		if (v && typeof v === 'object') {
			const o = v as Record<string, unknown>;
			const isPage = pageNode || PAGE_TYPES.has(String(o['@type']));
			const out: Record<string, unknown> = {};
			for (const [k, x] of Object.entries(o)) out[k] = toEnglish(x, k, isPage);
			if (o['@type'] === 'WebPage' || o['@type'] === 'FAQPage') out.inLanguage = 'en';
			return out;
		}
		return v;
	}

	const localized = $derived(
		locale() === 'en' ? (toEnglish(graph, null, false) as AnyNode[]) : graph
	);

	const serialized = $derived(
		JSON.stringify({ '@context': 'https://schema.org', '@graph': localized }).replace(
			/<\/script/gi,
			'<\\/script'
		)
	);

	// Avoid template literal with literal <script — confuses ESLint Svelte parser
	const jsonLdHtml = $derived(
		'<script type="application/ld+json">' + serialized + '<' + '/script>'
	);
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html jsonLdHtml}
</svelte:head>
