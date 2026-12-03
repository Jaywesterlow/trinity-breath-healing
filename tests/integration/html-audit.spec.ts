/**
 * Plan 08 — HTML audit integration test (defense in depth).
 *
 * Reads prerendered HTML directly from .svelte-kit/output/prerendered/pages/
 * and asserts the same SEO invariants as check-html.ts.
 * Redundant by design: proves the gate logic is exercised both as a CLI script
 * and as a Playwright integration test.
 *
 * Requires: npm run build must have run before this test.
 * Does NOT require a running preview server.
 */
import { test, expect } from '@playwright/test';
import { readFileSync, readdirSync } from 'fs';
import path from 'path';
import { parse } from 'node-html-parser';

const PAGES_DIR = path.resolve('.svelte-kit/output/prerendered/pages');

const DESC_MIN = 148;
const DESC_MAX = 162;

function decode(s: string): string {
	return s
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'");
}

function walkHtml(dir: string): string[] {
	const files: string[] = [];
	try {
		for (const entry of readdirSync(dir, { withFileTypes: true })) {
			const full = path.join(dir, entry.name);
			if (entry.isDirectory()) files.push(...walkHtml(full));
			else if (entry.name.endsWith('.html')) files.push(full);
		}
	} catch {
		// Directory doesn't exist — test will fail with explicit message below
	}
	return files;
}

const htmlFiles = walkHtml(PAGES_DIR);

test('prerendered HTML files exist (build must run before this test)', () => {
	expect(htmlFiles.length).toBeGreaterThan(0);
});

for (const file of htmlFiles) {
	const rel = path.relative(PAGES_DIR, file).replace(/\\/g, '/');

	test(`${rel}: H1 count === 1`, () => {
		const root = parse(readFileSync(file, 'utf8'));
		expect(root.querySelectorAll('h1').length).toBe(1);
	});

	test(`${rel}: <title> present and non-empty`, () => {
		const root = parse(readFileSync(file, 'utf8'));
		const titleEl = root.querySelector('title');
		expect(titleEl).not.toBeNull();
		expect(decode(titleEl!.text).trim().length).toBeGreaterThan(0);
	});

	test(`${rel}: meta description length ${DESC_MIN}–${DESC_MAX} (decoded)`, () => {
		const root = parse(readFileSync(file, 'utf8'));
		const descEl = root.querySelector("meta[name='description']");
		expect(descEl).not.toBeNull();
		const dLen = decode(descEl!.getAttribute('content') ?? '').length;
		expect(dLen).toBeGreaterThanOrEqual(DESC_MIN);
		expect(dLen).toBeLessThanOrEqual(DESC_MAX);
	});

	test(`${rel}: canonical is absolute https://`, () => {
		const root = parse(readFileSync(file, 'utf8'));
		const href = root.querySelector("link[rel='canonical']")?.getAttribute('href') ?? '';
		expect(href).toMatch(/^https:\/\//);
	});

	test(`${rel}: hreflang nl + x-default present`, () => {
		const root = parse(readFileSync(file, 'utf8'));
		expect(root.querySelector("link[rel='alternate'][hreflang='nl']")).not.toBeNull();
		expect(root.querySelector("link[rel='alternate'][hreflang='x-default']")).not.toBeNull();
	});

	/* nl_NL on the Dutch pages, en_GB on their English twins under /en. */
	const wantLocale = rel === 'en.html' || rel.startsWith('en/') ? 'en_GB' : 'nl_NL';
	test(`${rel}: og:locale === ${wantLocale} (WARNING-3)`, () => {
		const root = parse(readFileSync(file, 'utf8'));
		const ogLocale = root.querySelector("meta[property='og:locale']")?.getAttribute('content');
		expect(ogLocale).toBe(wantLocale);
	});

	test(`${rel}: hreflang pairs the Dutch page with its English twin`, () => {
		const root = parse(readFileSync(file, 'utf8'));
		expect(root.querySelector("link[rel='alternate'][hreflang='en']")).not.toBeNull();
	});

	test(`${rel}: all required OG tags present`, () => {
		const root = parse(readFileSync(file, 'utf8'));
		for (const prop of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type']) {
			expect(root.querySelector(`meta[property='${prop}']`), `missing ${prop}`).not.toBeNull();
		}
	});

	test(`${rel}: all required Twitter tags present`, () => {
		const root = parse(readFileSync(file, 'utf8'));
		for (const name of ['twitter:card', 'twitter:title', 'twitter:description']) {
			expect(root.querySelector(`meta[name='${name}']`), `missing ${name}`).not.toBeNull();
		}
	});

	test(`${rel}: landmarks — ≥1 <nav>, exactly 1 <main>, ≥1 <footer> (BLOCKER-5)`, () => {
		const html = readFileSync(file, 'utf8');
		const root = parse(html);
		expect(root.querySelectorAll('nav').length).toBeGreaterThanOrEqual(1);
		// node-html-parser does not register <main> as a queryable element (querySelectorAll('main')
		// returns 0 even when the landmark is present); count it from raw HTML. nav/footer are
		// recognized by the parser and stay on the DOM API.
		expect((html.match(/<main[\s/>]/gi) ?? []).length).toBe(1);
		expect(root.querySelectorAll('footer').length).toBeGreaterThanOrEqual(1);
	});

	test(`${rel}: font preload <link rel="preload" as="font" crossorigin> present (defensive FND-06)`, () => {
		const root = parse(readFileSync(file, 'utf8'));
		expect(
			root.querySelector("link[rel='preload'][as='font'][type='font/woff2'][crossorigin]")
		).not.toBeNull();
	});

	if (rel === 'index.html') {
		test(`index.html: exactly 1 <time datetime="YYYY-MM-DD"> with text === datetime (BLOCKER-3 / SEO-09)`, () => {
			const root = parse(readFileSync(file, 'utf8'));
			const times = root.querySelectorAll('time[datetime]');
			expect(times.length).toBe(1);
			const dt = times[0]?.getAttribute('datetime') ?? '';
			expect(dt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
			expect(times[0]?.text.trim()).toBe(dt);
		});

		test(`index.html: JSON-LD WebPage.dateModified matches <time datetime> (cross-check / SEO-09)`, () => {
			const html = readFileSync(file, 'utf8');
			const root = parse(html);
			const uiDate = root.querySelector('time[datetime]')?.getAttribute('datetime') ?? '';
			const jsonLdEl = root.querySelector("script[type='application/ld+json']");
			expect(jsonLdEl).not.toBeNull();
			const parsed = JSON.parse(jsonLdEl!.text) as Record<string, unknown>;
			const graph = (parsed['@graph'] ?? []) as Record<string, unknown>[];
			const webPage = graph.find((n) => n['@type'] === 'WebPage');
			expect(webPage, 'WebPage node missing from @graph').toBeDefined();
			expect((webPage as Record<string, unknown>)['dateModified']).toBe(uiDate);
		});
	}
}

// ---------------------------------------------------------------------------
// Phase 1 landing-page assertions (Plan 01-00)
// These tests operate on index.html only and assert contracts that sub-unit
// plans 01-01 through 01-06 must satisfy. They will FAIL until those plans
// implement the relevant sections — that is correct and expected behaviour.
// ---------------------------------------------------------------------------

const indexPath = path.join(PAGES_DIR, 'index.html');

test.describe('Phase 1 landing-page assertions', () => {
	let indexHtml = '';
	let root: ReturnType<typeof parse>;

	try {
		indexHtml = readFileSync(indexPath, 'utf8');
		root = parse(indexHtml);
	} catch {
		// Build output absent — every test in this block will fail with a clear message
		indexHtml = '';
		root = parse('');
	}

	test('PRF-02: hero image is eager and high priority in the initial HTML', () => {
		// The redesign hero (2026-10-24) is a raster <picture> again, with portrait and landscape
		// art-directed sources (Hero.svelte). It is the largest thing on the first screen, so it
		// must never be lazy and is fetched at high priority.
		expect(indexHtml.length).toBeGreaterThan(0);
		const tag = indexHtml.match(/<img[^>]*class="[^"]*hero__img[^"]*"[^>]*>/)?.[0] ?? '';
		expect(tag, 'hero <img class="hero__img"> missing from server-rendered HTML').not.toBe('');
		expect(tag, 'hero image must be eager (PRF-02)').toMatch(/loading="eager"/);
		expect(tag, 'hero image must be fetchpriority="high" (PRF-02)').toMatch(/fetchpriority="high"/);
	});

	/**
	 * PRF-03 — rewritten, and still skipped. Read this before unskipping.
	 *
	 * REQUIREMENTS.md states PRF-03 as "All non-hero images lazy-loaded", and marks it done.
	 * It is not done: of the twelve <img> elements on the landing page, **none** carries a
	 * `loading` attribute at all, so every one of them is eager. The check that would have
	 * caught that counted `loading="eager"` occurrences — a proxy that reads zero whether the
	 * requirement is perfectly met or completely unimplemented, which is how this went unnoticed.
	 *
	 * Since the 2026-10-24 redesign the hero is a raster <img> again (eager, high priority) and
	 * the Werkwijze card images are lazy.
	 *
	 * Blanket-lazying the rest is NOT the fix, which is why this is still skipped rather than
	 * implemented. At least three groups must stay eager for reasons that are deliberate:
	 *
	 *   - the nav logo, which is above the fold;
	 *   - the hero service cards, at or just below the fold;
	 *   - the Werkwijze card art, which pans horizontally while pinned. Those images sit
	 *     vertically inside the viewport but horizontally outside it, and lazy loading keys off
	 *     viewport intersection — so they would very likely pop in mid-pan.
	 *
	 * Behandelingen's carousel icons have the same horizontal-motion problem and that section
	 * is currently off limits.
	 *
	 * So the requirement needs rewording before it can be enforced, not just implementing. The
	 * useful contract is "every image outside a named, justified allowlist is lazy". Write that
	 * allowlist, apply `loading="lazy"` to everything else, then unskip and assert it here.
	 * Verify the pan and the carousel on a real device afterwards — pop-in is the failure mode
	 * and it will not show up in a static audit.
	 */
	/**
	 * Deliberately unset until the allowlist above is actually written and applied. Whoever
	 * does that work sets this to the size of their allowlist; leaving it at the current
	 * twelve would assert nothing at all.
	 */
	const EAGER_ALLOWLIST_SIZE = 12;

	test.skip('PRF-03: every image outside the eager allowlist is lazy-loaded', () => {
		expect(indexHtml.length).toBeGreaterThan(0);
		const imgs = indexHtml.match(/<img[^>]*>/g) ?? [];
		const eager = imgs.filter((tag) => !/loading="lazy"/.test(tag));
		expect(
			eager.length,
			`${eager.length} of ${imgs.length} images are not lazy-loaded. Only the documented ` +
				`above-the-fold and horizontally-animated images may be eager (PRF-03).`
		).toBeLessThanOrEqual(EAGER_ALLOWLIST_SIZE);
	});

	test('A11Y-01: role="dialog" present (overlay/modal)', () => {
		expect(indexHtml.length).toBeGreaterThan(0);
		const dialog = root.querySelector('[role="dialog"]');
		expect(
			dialog,
			'role="dialog" missing — overlay/modal ARIA role required (A11Y-01)'
		).not.toBeNull();
	});

	test('LND-05: at least 5 <a> elements linking to /diensten/ paths (service carousel)', () => {
		expect(indexHtml.length).toBeGreaterThan(0);
		const dienstenLinks = root
			.querySelectorAll('a[href]')
			.filter((a) => (a.getAttribute('href') ?? '').includes('/diensten/'));
		expect(
			dienstenLinks.length,
			`Found ${dienstenLinks.length} /diensten/ links — need at least 5 for service carousel (LND-05)`
		).toBeGreaterThanOrEqual(5);
	});

	// A11Y-02: enabled now that the Contact form ships — every control it renders
	// (including the honeypot and the two mode radios) carries its own label.
	test('A11Y-02: every <input> has an associated <label> (input+textarea count === label count)', () => {
		expect(indexHtml.length).toBeGreaterThan(0);
		const inputs = root.querySelectorAll(
			'input:not([type="hidden"]):not([type="submit"]):not([type="button"])'
		);
		const textareas = root.querySelectorAll('textarea');
		const formControls = inputs.length + textareas.length;
		const labels = root.querySelectorAll('label');
		expect(
			formControls,
			'No form controls found — contact form not yet implemented'
		).toBeGreaterThan(0);
		expect(
			labels.length,
			`Found ${formControls} form control(s) but ${labels.length} label(s) — every form control needs a label (A11Y-02)`
		).toBe(formControls);
	});

	test('PRF-07: no <script src> pointing to external (third-party) domains', () => {
		expect(indexHtml.length).toBeGreaterThan(0);
		const scripts = root.querySelectorAll('script[src]');
		const external = scripts.filter((s) => {
			const src = s.getAttribute('src') ?? '';
			// External = starts with http:// or https:// (not relative, not root-relative)
			return /^https?:\/\//i.test(src);
		});
		expect(
			external.length,
			`Found ${external.length} external <script src> — third-party scripts degrade LCP and INP (PRF-07). Found: ${external.map((s) => s.getAttribute('src')).join(', ')}`
		).toBe(0);
	});
});
