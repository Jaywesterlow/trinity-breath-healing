import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', '.svx'],
	preprocess: [vitePreprocess(), mdsvex({ extensions: ['.svx'] })],
	compilerOptions: {
		runes: true
	},
	kit: {
		// Every stylesheet goes into the HTML instead of a separate request (2026-10-28):
		// on a phone over 4G the four blocking CSS files held the first paint back about
		// 1.5s (Lighthouse). Same CSS, same order, so nothing looks different; the CSP
		// below already allows inline styles. 160KB covers all of them (the largest is 74KB raw).
		inlineStyleThreshold: 160 * 1024,
		adapter: adapter({
			runtime: 'nodejs22.x', // Vercel discontinued nodejs20.x in October 2026; every deploy on it fails
			// regions: ['fra1'] applies to Vercel Functions only; static prerender ships globally via Vercel CDN
			regions: ['fra1']
		}),
		alias: {
			$schema: 'src/lib/schema',
			$content: 'src/content'
		},
		prerender: {
			entries: ['*', '/en'], // every discoverable route (Pitfall #8); /en seeds the English crawl
			handleHttpError: 'fail' // any 404 during prerender fails the build
		},
		/**
		 * CSP lives here rather than in vercel.json so SvelteKit can hash its own
		 * inline hydration script at build time. A hand-written header would have
		 * needed 'unsafe-inline' to let that script run, which defeats the point
		 * of having a script-src at all.
		 *
		 * The remaining headers (HSTS, nosniff, Referrer-Policy, X-Frame-Options,
		 * Permissions-Policy) stay in vercel.json — a meta-tag CSP cannot express
		 * frame-ancestors, so X-Frame-Options carries that.
		 *
		 * Everything is 'self': the site loads no third-party resource at all,
		 * which is what keeps it out of cookie-banner territory. Adding an
		 * embed, a CDN script or a captcha later means widening this — treat
		 * that as the warning it is.
		 *
		 * Plausible was dropped on 2026-11-11 (no analytics without the
		 * client's go-ahead), so plausible.io is no longer allowed here. If
		 * analytics come back, add the origin to script-src and connect-src,
		 * and name the tool in /privacyverklaring again. CSP is a build-time
		 * header and cannot read a runtime env var.
		 */
		csp: {
			mode: 'hash',
			directives: {
				'default-src': ['self'],
				'script-src': ['self'],
				'style-src': ['self', 'unsafe-inline'],
				'img-src': ['self', 'data:'],
				'font-src': ['self'],
				'connect-src': ['self'],
				'form-action': ['self'],
				'base-uri': ['self'],
				'object-src': ['none']
			}
		}
	}
};

export default config;
