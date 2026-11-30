<script lang="ts">
	import { t, lhref, tx } from '$lib/i18n/t';
	/**
	 * /behandelingen — the same treatments, reached from the other end.
	 *
	 * /diensten lists them by name. This page lists what people actually arrive
	 * with and routes each complaint to the treatments that address it, because
	 * "ik slaap al maanden slecht" is how the question gets asked, both to a
	 * person and to a search box. Content comes from `$lib/content/klachten`,
	 * which is built from the practitioner's own helpsWith lists — see the note
	 * at the top of that file.
	 *
	 * The two pages are linked to each other rather than competing: this one ends
	 * by pointing at /diensten, and every group links into the individual pages.
	 */
	import { Breadcrumbs } from '$lib/components/ui';
	import { PageShell, PageHead, PageSection, CtaBand } from '$lib/components/page';
	import { BRAND as BRAND_NL } from '$lib/constants/brand';
	import { KLACHTEN as KLACHTEN_NL } from '$lib/content/klachten';
	import { reveal } from '$lib/actions/reveal';
	import { paintGreen } from '$lib/paint';
	import type { PageData } from './$types';
	const BRAND = tx(BRAND_NL);
	const KLACHTEN = tx(KLACHTEN_NL);

	let { data }: { data: PageData } = $props();

	const nameOf = (slug: string) => BRAND.services.find((s) => s.slug === slug)?.name ?? slug;
</script>

<Breadcrumbs items={data.crumbs} />

<PageShell>
	<PageHead
		eyebrow={t('Behandelingen')}
		lead={t(
			'Je hoeft niet precies te weten welke behandeling bij je past. Misschien ervaar je stress, vermoeidheid, onrust of voel je dat je uit balans bent. Kijk rustig wat je herkent. Samen kijken we wat bij jou past.'
		)}
	>
		{t('Waar kom je mee?')}
	</PageHead>

	<!-- Eight complaints (Kinderen en gezinnen 2026-11-11) as green watercolour cards (2026-10-29, owner: the cards get
	     the home page's painted green, the treatments become small gold tags), two
	     across on a tablet and three on a laptop; each keeps its anchor id, which other
	     pages link to. No reveal: a card is a third of the screen or more, over the
	     limit for a fading block (reveal-audit.spec.ts). -->
	<ul class="klachten">
		{#each KLACHTEN as klacht, i (klacht.id)}
			<li class="klacht" id={klacht.id} style:--paint={paintGreen(i + 2)}>
				<h2 class="klacht__title">{klacht.title}</h2>
				<p class="klacht__body">{klacht.body}</p>
				<ul class="klacht__services">
					{#each klacht.services as slug (slug)}
						<li>
							<a
								class="chip btn-pill btn-host text-roll roll-host"
								href={lhref(`/diensten/${slug}`)}
								data-label={nameOf(slug)}
							>
								<span class="text-roll__face">{nameOf(slug)}</span>
							</a>
						</li>
					{/each}
				</ul>
			</li>
		{/each}
	</ul>

	<p class="klachten__alt" use:reveal>
		{t('Liever per behandeling lezen?')}
		<a class="link-underline" href={lhref('/diensten')}>{t('Bekijk alle diensten op naam')}</a>.
	</p>

	<!-- Her "Aanvullende ondersteuning" (WhatsApp 2026-10-31, 21:24) and the note she sent
	     at 21:53 said the same thing, so this is one block: the first, plus the note's
	     "Ik stel geen diagnoses". The band below carries no note for the same reason. -->
	<PageSection id="aanvullend" title={t('Aanvullende ondersteuning')}>
		<p class="aanvullend" use:reveal>
			{t(
				'De behandelingen bij Trinity Breath & Healing zijn gericht op ontspanning, bewustwording en persoonlijk welzijn.'
			)}
			{BRAND.disclaimer}
		</p>
	</PageSection>

	<CtaBand
		id="verder"
		title={t('Staat jouw hulpvraag er niet bij?')}
		lead={t(
			'Dat is helemaal niet erg. Tijdens een kennismakingsgesprek van 30 minuten bespreken we wat je ervaart en waar je behoefte aan hebt. Samen kijken we welke behandeling bij jou past.'
		)}
		label={t('Plan een kennismaking')}
		href={lhref('/contact')}
	/>
</PageShell>

<style>
	.klachten {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-5);
	}

	.klacht {
		display: flex;
		flex-direction: column;
		padding: var(--space-8) var(--space-6) var(--space-6);
		border-radius: 1.125rem; /* the home page's green cards */
		background: var(--paint, var(--paint-green));
		color: var(--color-bg-sand);
		scroll-margin-top: calc(var(--nav-height) + var(--space-6));
	}

	.klacht__title {
		margin: 0 0 var(--space-3);
		font-family: var(--font-display);
		font-size: var(--fs-h3);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-tight);
		color: var(--color-bg-sand);
		text-wrap: balance;
	}

	.klacht__body {
		flex: 1;
		margin: 0;
		font-family: var(--font-body);
		font-size: var(--fs-body);
		font-weight: var(--font-weight-light);
		line-height: var(--line-height-normal);
		color: var(--color-bg-sand);
	}

	.klacht__services {
		list-style: none;
		margin: var(--space-6) 0 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	/* Small tags in the site's button (2026-10-29, owner: brown "like the original
	   call-to-action colors" with the buttons' hover, not gold, no glow): .btn-pill
	   brings the brown fill and the swap, .text-roll the rolling label, both from
	   app.css. Only the size is the tag's own. 28px tall, over the 24px target minimum. */
	.chip {
		display: inline-flex;
		align-items: stretch;
		min-height: 1.75rem;
		padding: 0 var(--space-3);
		border-radius: var(--radius-full);
		font-family: var(--font-body);
		font-size: 0.8125rem; /* 13px */
		text-decoration: none;
	}

	.chip:focus-visible {
		outline: 2px solid var(--color-bg-sand);
		outline-offset: 2px;
	}

	.aanvullend {
		margin: 0;
		font-family: var(--font-body);
		font-size: var(--fs-body);
		font-weight: var(--font-weight-light);
		line-height: var(--line-height-loose);
		color: var(--color-text-subtle);
	}

	.klachten__alt {
		margin: var(--block-gap) auto var(--space-8);
		max-width: 60ch;
		font-family: var(--font-body);
		font-size: var(--fs-body);
		line-height: var(--line-height-loose);
		color: var(--color-text-subtle);
		text-align: center;
	}

	@media (min-width: 700px) {
		.klachten {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 1100px) {
		/* Three across, on a six-track grid so a short last row can be centred:
		   one card alone sits in the middle, two sit side by side in the middle,
		   not under the first two. */
		.klachten {
			grid-template-columns: repeat(6, minmax(0, 1fr));
		}

		.klacht {
			grid-column: span 2;
		}

		.klacht:last-child:nth-child(3n + 1) {
			grid-column: 3 / span 2;
		}

		.klacht:nth-last-child(2):nth-child(3n + 1) {
			grid-column: 2 / span 2;
		}
	}
</style>
