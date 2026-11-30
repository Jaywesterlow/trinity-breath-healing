<script lang="ts">
	import { t, lhref } from '$lib/i18n/t';
	let { inverted = false, footer = false }: { inverted?: boolean; footer?: boolean } = $props();
</script>

<a
	href={lhref('/')}
	class="logo"
	class:logo--inverted={inverted}
	class:logo--footer={footer}
	aria-label={t('TRINITY Breath & Healing — naar home')}
>
	<div class="logo__icon">
		<img src="/trinity-logo.svg" alt="" aria-hidden="true" />
	</div>
	<div class="logo__text">
		<span class="logo__name">TRINITY</span>
		<span class="logo__sub">Breath &amp; Healing</span>
	</div>
</a>

<style>
	.logo {
		display: flex;
		gap: var(--space-1);
		text-decoration: none;
		flex-shrink: 0;
		align-items: center;
	}

	/* Clipping wrapper matches Figma: 50×40 box, image slightly overflows and is cropped */
	.logo__icon {
		position: relative;
		width: 2.5rem; /* 40px, was 50 — the owner asked for a smaller logo */
		height: 2rem; /* 32px, was 40 */
		flex-shrink: 0;
		overflow: hidden;
	}

	.logo__icon img {
		position: absolute;
		width: 115.13%;
		height: 120.11%;
		left: -7.49%;
		top: -10.06%;
		max-width: none;
	}

	.logo__text {
		display: flex;
		flex-direction: column;
		justify-content: space-around;
		align-items: center;
		width: auto; /* was a fixed 115px; at the smaller size the text sets its own width */
		height: 100%;
		flex-shrink: 0;
	}

	.logo__name {
		font-family: 'Cinzel', serif;
		font-size: 1.2rem; /* was 1.5rem */
		font-weight: var(--font-weight-regular);
		letter-spacing: 2.3px;
		color: #404040;
		line-height: 1;
		width: 100%;
		transition: color var(--motion-base);
	}

	.logo__sub {
		font-family: 'Montserrat', sans-serif;
		font-weight: 300;
		font-size: 0.5625rem; /* 9px, was 10 */
		white-space: nowrap;
		letter-spacing: 1.2px;
		color: #73684a; /* darkened for WCAG AA: was #7a6f4f at 4.43:1, now 4.90:1 on --color-bg-sand */
		line-height: 1;
		width: 100%;
		transition: color var(--motion-base);
	}

	/* Inverted: mobile overlay open (dark background) */
	.logo--inverted .logo__name {
		color: var(--color-bg-sand);
	}

	/* Sand, not the pale gold this used to be. The inverted logo now sits on
	   --color-brand-green rather than forest, and that green tops out at 4.50:1
	   against pure sand — there is no gold tint left with any headroom on it
	   (#c3bba2 lands at 2.64:1, and even a near-white gold only reaches 4.18).
	   The gold subtitle survives untouched on the light ground above. */
	.logo--inverted .logo__sub {
		color: var(--color-bg-sand);
	}

	/* Footer variant: larger sizes */
	.logo--footer {
		align-items: flex-start;
	}

	.logo--footer .logo__text {
		width: auto;
	}

	.logo--footer .logo__sub {
		white-space: nowrap;
	}

	.logo--footer .logo__icon {
		width: 3rem; /* 48px mobile */
		height: 2.4rem;
	}

	.logo--footer .logo__name {
		font-size: 1.25rem;
		letter-spacing: 0.12em;
	}

	.logo--footer .logo__sub {
		font-size: 0.6875rem;
		letter-spacing: 0.15em;
	}

	@media (min-width: 1100px) {
		.logo--footer .logo__icon {
			width: 3.75rem; /* 60px desktop, was 72 */
			height: 3rem;
		}

		.logo--footer .logo__name {
			font-size: 1.875rem; /* was 2.25rem */
		}

		.logo--footer .logo__sub {
			font-size: 0.875rem;
		}
	}
</style>
