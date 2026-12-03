<script lang="ts">
	import { t, lhref, tx } from '$lib/i18n/t';
	/**
	 * Over mij — the E-E-A-T page.
	 *
	 * Built as a finished page with the biography left open, rather than left as
	 * a "komt binnenkort" card, because the structure is the part that can be
	 * decided without the practitioner and the words are the part that cannot.
	 * Nothing here invents a qualification, a year or a training she may not
	 * have; every paragraph is her own text.
	 *
	 * The copy that IS here is hers already: the introduction is the approved
	 * landing-page text, imported from the same constant rather than reworded
	 * into a second version that would then drift, and the service summaries come
	 * straight from BRAND.services.
	 *
	 * See +page.ts for why the page is noindex until the markers are filled.
	 */
	import { Breadcrumbs } from '$lib/components/ui';
	import { ButtonLink } from '$lib/components/ui/interactions';
	import CredentialBadge from '$lib/components/ui/CredentialBadge.svelte';
	import DrawOn from '$lib/components/ui/DrawOn.svelte';
	import { PageShell, PageHead, PageSection, CtaBand, ServiceCard } from '$lib/components/page';
	import { reveal } from '$lib/actions/reveal';
	import { paintGreen } from '$lib/paint';
	// The same portrait the landing page draws, see OverMij.svelte.
	import portrait from '$lib/images/about-portrait-1.svg?raw';
	import { BRAND as BRAND_NL } from '$lib/constants/brand';
	import { ABOUT_INTRO as ABOUT_INTRO_NL } from '$lib/content/about';
	import {
		COMPLETED_TRAININGS as COMPLETED_TRAININGS_NL,
		PLANNED_TRAININGS as PLANNED_TRAININGS_NL
	} from '$lib/constants/trainings';
	import type { PageData } from './$types';
	const BRAND = tx(BRAND_NL);
	const ABOUT_INTRO = tx(ABOUT_INTRO_NL);
	const COMPLETED_TRAININGS = tx(COMPLETED_TRAININGS_NL);
	const PLANNED_TRAININGS = tx(PLANNED_TRAININGS_NL);

	let { data }: { data: PageData } = $props();

	const areaList = BRAND.areaServed.join(', ');
</script>

<Breadcrumbs items={data.crumbs} />

<PageShell>
	<PageHead eyebrow={t('Over mij')} lead={ABOUT_INTRO}>
		{t('Vanuit eigen ervaring naar bewustwording')}
		{#snippet visual()}
			<div class="about-page__portrait">
				<DrawOn svg={portrait} />
			</div>
		{/snippet}
	</PageHead>

	<PageSection id="verhaal" eyebrow={t('Mijn verhaal')} title={t('Hoe ik hier terechtkwam')}>
		<!-- Her words, verbatim (WhatsApp, 2026-10-30). -->
		<p class="about-page__body" use:reveal>
			{t(
				'Ook ik heb een periode gekend waarin ik vastliep en mezelf gaandeweg uit het oog verloor. Een ingrijpende periode in mijn leven werd voor mij het begin van verandering.'
			)}
		</p>
		<p class="about-page__body" use:reveal>
			{t(
				'Ik voelde steeds sterker de behoefte om bewuster te leven, oude patronen te doorbreken en meer vanuit mijn eigen gevoel keuzes te maken. Dat bracht mij op een pad van persoonlijke ontwikkeling, waarin ik kennismaakte met ademwerk, lichaamsgerichte behandelingen en energetisch werk.'
			)}
		</p>
		<p class="about-page__body" use:reveal>
			{t(
				'Wat begon als een zoektocht naar meer balans en verbinding met mezelf, groeide uit tot een verlangen om ook anderen te begeleiden in hun eigen proces. Vanuit die ontwikkeling is Trinity Breath & Healing ontstaan.'
			)}
		</p>
	</PageSection>

	<PageSection id="werk" eyebrow={t('In de sessie')} title={t('Hoe ik werk')}>
		<p class="about-page__body" use:reveal>
			{t(
				'Er is tijdens een sessie geen moeten en geen tempo dat gehaald moet worden. Jouw lichaam bepaalt wat er op dat moment mogelijk is. Ik stem mijn begeleiding daarop af, met respect voor jouw grenzen en jouw eigen proces.'
			)}
		</p>
		<div class="about-page__more" use:reveal>
			<ButtonLink
				label={t('Lees meer over mijn werkwijze')}
				href={lhref('/werkwijze')}
				variant="secondary"
			/>
		</div>
	</PageSection>

	<PageSection id="opleiding" eyebrow={t('Achtergrond')} title={t('Opleiding en achtergrond')}>
		<p class="about-page__body" use:reveal>
			{t(
				'Sinds 2024 verdiep ik mij met veel toewijding in persoonlijke ontwikkeling, lichaamsgericht werk en energetische behandelingen. Door het volgen van verschillende opleidingen en trainingen blijf ik mijn kennis en vaardigheden verdiepen. Voor mij is bewustwording een voortdurend proces van leren, ervaren en groeien.'
			)}
		</p>
		<!-- A ledger, like the one on the landing page: date on the left, course and
		     school on the right, a rule between rows. -->
		<ul class="trainings">
			{#each COMPLETED_TRAININGS as training (training.date + training.name)}
				<li class="trainings__row" use:reveal>
					<span class="trainings__date">{training.dateLabel}</span>
					<span class="trainings__name">
						{training.name}{#if training.provider}<span class="trainings__provider"
								>{training.provider}</span
							>{/if}
					</span>
				</li>
			{/each}
		</ul>

		<CredentialBadge />

		<p class="about-page__body" use:reveal>
			{t(
				'Ik ben aangesloten bij beroepsvereniging CAT Collectief (lidmaatschap per 2027). Daarmee val ik onder hun onafhankelijke klachtenregeling.'
			)}
		</p>

		{#if PLANNED_TRAININGS.length > 0}
			<!-- Separated on purpose. Something she has planned is not something she
			     has completed, and on a health page that difference is the whole
			     point of publishing the list. -->
			<p class="trainings__planned" use:reveal>
				{t('Gepland:')}
				{#each PLANNED_TRAININGS as training, i (training.date + training.name)}{i > 0
						? ', '
						: ''}{training.name} ({training.dateLabel}){/each}
			</p>
		{/if}
	</PageSection>

	<PageSection id="doe" eyebrow={t('Behandelingen')} title={t('Wat ik doe')} wide>
		<p class="about-page__body about-page__body--intro" use:reveal>
			{t('In de praktijk werk ik met')}
			{BRAND.services.length}
			{t(
				'vormen van ademwerk, lichaamswerk en energetisch werk. Welke vorm het beste past, hangt af van wat er bij jou speelt — dat kijken we samen tijdens de kennismaking.'
			)}
		</p>
		<ul class="about-page__services">
			{#each BRAND.services as service, i (service.slug)}
				<li use:reveal>
					<ServiceCard
						paint={paintGreen(i)}
						href={lhref(`/diensten/${service.slug}`)}
						name={service.name}
						teaser={service.teaser}
					/>
				</li>
			{/each}
		</ul>
	</PageSection>

	<PageSection id="waar" eyebrow={t('Praktijk')} title={t('Waar ik werk')}>
		<p class="about-page__body" use:reveal>
			{BRAND.practice.locationNote}
			{BRAND.practice.homeVisitNote}
			{BRAND.practice.remoteNote}
			{t('Mensen komen naar me toe uit')}
			{areaList}
			{t('en omgeving.')}
		</p>
	</PageSection>

	<PageSection id="belangrijk" eyebrow={t('Goed om te weten')} title={t('Belangrijk om te weten')}>
		<div class="about-page__note" use:reveal>
			<p>{BRAND.disclaimer}</p>
			<p>
				{t(
					'Wat een sessie wel en niet is, en wanneer je beter eerst met je arts overlegt, staat uitgebreid op de'
				)} <a class="link-underline" href={lhref('/disclaimer')}>{t('disclaimerpagina')}</a>.
			</p>
		</div>
	</PageSection>

	<CtaBand
		id="kennismaken"
		title={t('Even kennismaken?')}
		lead={t(
			'Tijdens een kosteloze en vrijblijvende kennismaking van 30 minuten nemen we rustig de tijd om jouw wensen te bespreken en te kijken of mijn werkwijze bij jou past.'
		)}
		label={t('Plan een kennismaking')}
		href={lhref('/contact')}
	/>
</PageShell>

<style>
	/* DrawOn is display:contents, so the <svg> is the box; :global() because
	   {@html} content carries no scoping class. Same ink as the landing page. */
	/* Sized explicitly, not by percentage: the SVG carries its own 1060×1580
	   width/height attributes and a percentage height on the wrapper did not
	   resolve inside the head's centred grid cell, which left the drawing at
	   its full 1580px. Same height as PageHead's visual cell. */
	.about-page__portrait {
		height: 14rem;
		aspect-ratio: 1060 / 1580;
	}

	.about-page__portrait :global(svg.lt) {
		display: block;
		width: 100%;
		height: 100%;
	}

	@media (min-width: 1100px) {
		.about-page__body {
			font-size: var(--fs-body-lg);
		}

		.about-page__portrait {
			height: clamp(10rem, 16vw, 16rem);
		}
	}

	.about-page__portrait :global(svg.lt > path) {
		fill: var(--color-fg-forest);
	}

	.about-page__body {
		margin: 0 0 var(--space-4);
		font-family: var(--font-body);
		/* Lead size from the desktop breakpoint up; on a phone the intro at that size
		   ran to 298px, over the third-of-the-viewport band the reveal keeps to. */
		font-size: var(--fs-body);
		font-weight: var(--font-weight-light);
		line-height: var(--line-height-loose);
		color: var(--color-text-subtle);
	}

	.about-page__body:last-child {
		margin-bottom: 0;
	}

	.about-page__more {
		margin-top: var(--space-2);
	}

	.about-page__body--intro {
		max-width: 66ch;
		margin-bottom: var(--space-8);
	}

	.trainings {
		list-style: none;
		margin: var(--space-6) 0 var(--space-4);
		padding: 0;
	}

	.trainings__row {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-1) var(--space-6);
		padding: var(--space-3) 0;
		border-top: 1px solid color-mix(in srgb, var(--brand-border) 20%, transparent);
	}

	.trainings__row:last-child {
		border-bottom: 1px solid color-mix(in srgb, var(--brand-border) 20%, transparent);
	}

	.trainings__date {
		font-family: var(--font-display);
		font-size: var(--fs-body);
		color: var(--brand-border);
	}

	.trainings__name {
		font-family: var(--font-body);
		font-size: var(--fs-body);
		line-height: var(--line-height-normal);
		color: var(--color-fg-forest);
	}

	/* The school on its own line under the course. It is the part a sceptical
	   reader checks, so it stays visible rather than collapsing into a tooltip —
	   just quieter than the course itself. */
	.trainings__provider {
		display: block;
		font-size: var(--fs-body-sm);
		color: var(--color-text-subtle);
	}

	.trainings__planned {
		margin: 0 0 var(--space-4);
		font-family: var(--font-body);
		font-size: var(--fs-body);
		color: var(--color-text-subtle);
	}

	.about-page__services {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-4);
	}

	.about-page__note {
		max-width: 66ch;
		padding-left: var(--space-5);
		border-left: 2px solid var(--brand-border);
	}

	.about-page__note p {
		margin: 0 0 var(--space-3);
		font-family: var(--font-body);
		font-size: var(--fs-body);
		line-height: var(--line-height-loose);
		color: var(--color-text-subtle);
	}

	.about-page__note p:last-child {
		margin-bottom: 0;
	}

	@media (min-width: 30rem) {
		.trainings__row {
			grid-template-columns: 9rem minmax(0, 1fr);
		}
	}

	@media (min-width: 700px) {
		.about-page__services {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 1100px) {
		.about-page__services {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	@media (min-width: 1536px) {
		.about-page__services {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}
</style>
