<script lang="ts">
	/**
	 * NL / EN, in the bar next to the menu button and the booking button, so it is
	 * one tap on every width without opening the menu. Each link goes to the same
	 * page in the other language (`/werkwijze` <-> `/en/werkwijze`). Real links,
	 * not a script: crawlers follow them, and the English pages are found through
	 * them as much as through the sitemap. A full page load on purpose
	 * (data-sveltekit-reload): html[lang] is set on the server, and the nav and
	 * footer, which stay mounted between pages, are rendered fresh in the new language.
	 */
	import { page } from '$app/state';
	import { localeOfPath, localePath, stripLocale, type Locale } from '$lib/i18n';

	let { inverted = false }: { inverted?: boolean } = $props();

	const current = $derived(localeOfPath(page.url.pathname));
	const base = $derived(stripLocale(page.url.pathname));

	const OPTIONS: { locale: Locale; short: string; name: string }[] = [
		{ locale: 'nl', short: 'NL', name: 'Nederlands' },
		{ locale: 'en', short: 'EN', name: 'English' }
	];
</script>

<div
	class="lang"
	class:lang--inverted={inverted}
	role="group"
	aria-label={current === 'en' ? 'Language' : 'Taal'}
>
	{#each OPTIONS as opt, i (opt.locale)}
		{#if i > 0}<span class="lang__sep" aria-hidden="true">/</span>{/if}
		<a
			class="lang__link"
			class:lang__link--active={current === opt.locale}
			href={localePath(base, opt.locale)}
			hreflang={opt.locale}
			lang={opt.locale}
			aria-label={opt.name}
			aria-current={current === opt.locale ? 'true' : undefined}
			data-sveltekit-reload>{opt.short}</a
		>
	{/each}
</div>

<style>
	.lang {
		display: flex;
		align-items: center;
		gap: 0.125rem;
		font-family: var(--font-body);
		font-size: 0.875rem;
		letter-spacing: 0.06em;
		color: var(--brand-muted);
		flex-shrink: 0;
	}

	/* 44px tall touch target, the text itself stays small. */
	.lang__link {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 2.25rem;
		min-height: 2.75rem;
		color: inherit;
		text-decoration: none;
		border-radius: var(--radius-full);
		transition: color var(--motion-fast);
	}

	.lang__link--active {
		color: var(--color-fg-forest);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.3em;
		text-decoration-thickness: 1px;
	}

	@media (hover: hover) and (pointer: fine) {
		.lang__link:hover {
			color: var(--color-fg-forest);
		}
	}

	.lang__sep {
		opacity: 0.5;
	}

	/* A small phone has no room for both next to the logo: there the switch is just
	   the other language, the one you would tap. */
	@media (max-width: 479.98px) {
		.lang__link--active,
		.lang__sep {
			display: none;
		}
	}

	.lang--inverted,
	.lang--inverted .lang__link--active,
	.lang--inverted .lang__link:hover {
		color: var(--color-bg-sand);
	}
</style>
