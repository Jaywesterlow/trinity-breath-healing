<script lang="ts">
	import { ButtonLink } from '$lib/components/ui/interactions';
	import { t, lhref } from '$lib/i18n/t';
</script>

<div class="nav__cta">
	<ButtonLink label={t('Maak een afspraak')} href={lhref('/contact')} />
</div>

<style>
	.nav__cta {
		display: none;
	}

	@media (min-width: 1100px) {
		.nav__cta {
			display: flex;
			align-items: center;
			gap: var(--space-2);
			flex-shrink: 0;
		}
	}
</style>
