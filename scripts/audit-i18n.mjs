/**
 * English pages: nothing left in Dutch, and no link that drops the reader back
 * into the Dutch site.
 *
 * Reads the prerendered HTML of a build made with VITE_I18N_STRICT=1, where a
 * string with no English entry renders as ⟦dutch text⟧. Three checks per /en page:
 *   1. no ⟦…⟧ markers (untranslated keys, also in attributes and JSON-LD);
 *   2. no text node or label (aria-label, alt, title, placeholder, tooltip) that
 *      reads as Dutch outside an element with its own lang (copy never wrapped in t());
 *   3. no internal page link without the /en prefix.
 * `--dump file.json` writes the missing keys, for translating.
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'node-html-parser';

const ROOT = '.svelte-kit/output/prerendered/pages';
const dumpAt = process.argv.indexOf('--dump');
const dumpFile = dumpAt > -1 ? process.argv[dumpAt + 1] : null;

const walk = (d) =>
	readdirSync(d).flatMap((f) => {
		const p = join(d, f);
		return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
	});

const DUTCH = new Set(
	'de het een je jouw jij van ik mijn met voor niet wat zijn wordt kun kunt bij naar ook dat deze er wij jullie onze ons hoe waar wanneer waarom geen maar dan nog heb hebt heeft om tot uit sessie behandeling behandelingen afspraak'.split(
		' '
	)
);
// Names and brand words that are the same in both languages.
const ALLOW =
	/^(Trinity|TRINITY|Brigitte|Grohe|NL|EN|KvK|BTW|btw|Breath|Healing|Het Coach Lokaal)$/;

const missing = new Set();
const problems = [];
const files = walk(ROOT);
for (const file of files) {
	const rel =
		'/' +
		relative(ROOT, file)
			.replace(/\.html$/, '')
			.replace(/(^|\/)index$/, '');
	const html = readFileSync(file, 'utf8');
	const en = rel === '/en' || rel.startsWith('/en/');
	// Innermost first: a translated template can contain a marked value (⟦Wat is ⟦X⟧?⟧).
	const markers = [];
	let rest = html;
	for (let guard = 0; guard < 20 && rest.includes('⟦'); guard++)
		rest = rest.replace(/⟦([^⟦⟧]*)⟧/g, (_m, k) => (markers.push(k), k));
	if (!en) {
		if (markers.length) problems.push(`${rel}: ${markers.length} ⟦⟧ markers on a Dutch page`);
		continue;
	}
	for (const m of markers)
		missing.add(
			m
				.replace(/&quot;/g, '"')
				.replace(/&amp;/g, '&')
				.replace(/&#39;/g, "'")
		);
	if (markers.length) problems.push(`${rel}: ${markers.length} untranslated strings`);

	const doc = parse(html, { comment: false });
	const body = doc.querySelector('body');
	const leaks = [];
	const visit = (node, lang) => {
		if (node.nodeType === 3) {
			const text = node.rawText.replace(/\s+/g, ' ').trim();
			if (!text || lang !== 'en' || text.includes('⟦')) return; // an explicit lang (a quoted review) is its own language
			const words = text.toLowerCase().match(/[a-zà-ÿ]+/g) ?? [];
			const hits = words.filter((w) => DUTCH.has(w)).length;
			if (hits >= 2 || (words.length <= 3 && hits >= 1 && !ALLOW.test(text)))
				leaks.push(text.slice(0, 90));
			return;
		}
		if (node.nodeType !== 1) return;
		const tag = node.rawTagName?.toLowerCase();
		if (lang === 'en' && !node.getAttribute?.('lang'))
			for (const a of ['aria-label', 'alt', 'title', 'placeholder', 'data-tooltip']) {
				const v = node.getAttribute?.(a);
				if (!v) continue;
				const ws = v.toLowerCase().match(/[a-zà-ÿ]+/g) ?? [];
				if (ws.filter((w) => DUTCH.has(w)).length >= 2) leaks.push(`[${a}] ${v.slice(0, 80)}`);
			}
		if (tag === 'script' || tag === 'style' || tag === 'svg' || tag === 'noscript') return;
		const own = node.getAttribute?.('lang');
		for (const c of node.childNodes) visit(c, own ?? lang);
	};
	if (body) visit(body, 'en'); // the page's own language; children with a lang attribute override it
	if (leaks.length) problems.push(`${rel}: Dutch text\n    ${[...new Set(leaks)].join('\n    ')}`);

	const badLinks = doc
		.querySelectorAll('a[href]')
		.map((a) => a.getAttribute('href'))
		.filter(
			(h) =>
				h.startsWith('/') &&
				!h.startsWith('//') &&
				!/^\/en(\/|$|#|\?)/.test(h) &&
				!/\.[a-z0-9]{2,5}($|[?#])/i.test(h) &&
				!h.startsWith('/_app') &&
				!h.startsWith('/api')
		);
	// The language switch links to the Dutch twin on purpose.
	const realBad = badLinks.filter(
		(h) => h !== rel.replace(/^\/en/, '') && !(rel === '/en' && h === '/')
	);
	if (realBad.length)
		problems.push(`${rel}: links without /en: ${[...new Set(realBad)].join(' ')}`);
}

if (dumpFile) writeFileSync(dumpFile, JSON.stringify([...missing].sort(), null, 1));
console.log(`${files.length} pages, ${missing.size} untranslated strings`);
if (problems.length) {
	console.log(problems.join('\n'));
	process.exit(1);
}
console.log('i18n: every English page is fully English');
