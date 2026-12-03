<script lang="ts">
	import { t, lhref } from '$lib/i18n/t';
	let {
		heading,
		links
	}: {
		heading: string;
		links: Array<{ href: string; label: string }>;
	} = $props();
</script>

<!-- No reveal in here: the footer fades its nav columns as one block (see Footer.svelte).
     They used to fade per heading and per link, which at 43 footer lines was the bulk of
     the "everything fades" the 2026-09-15 audit set out to remove. -->
<section class="col">
	<h2 class="col__heading">{heading}</h2>
	<ul class="col__links">
		{#each links as link (link.href)}
			<li><a class="link-underline" href={lhref(link.href)}>{t(link.label)}</a></li>
		{/each}
	</ul>
</section>

<style>
	.col__heading {
		font-family: var(--font-display);
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-regular);
		color: var(--color-bg-sand);
		margin: 0 0 var(--space-3);
		line-height: var(--line-height-snug);
	}

	.col__links {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.col__links a {
		font-family: var(--font-body);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-regular);
		color: var(--color-bg-sand);
		text-decoration: none;
		line-height: var(--line-height-normal);
		position: relative;
	}

	/* Underline reveal — same vocabulary as the footer's legal links. */
	/* The wipe is .link-underline in app.css. */

	@media (min-width: 1024px) {
		.col__heading {
			font-size: var(--font-size-heading-sm);
			margin-bottom: var(--space-4);
		}

		.col__links {
			gap: var(--space-4); /* 16px; Figma spec 15px — 1px deviation acceptable */
		}

		.col__links a {
			font-size: var(--font-size-base);
		}
	}
</style>
