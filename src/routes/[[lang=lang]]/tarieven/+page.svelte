<script lang="ts">
	import { t, lhref, tx } from '$lib/i18n/t';
	/**
	 * /tarieven — her text, WhatsApp 2026-10-31, 20:24. Real tables, because a
	 * price next to a treatment and a duration is what a crawler lifts from a page.
	 */
	import { Breadcrumbs } from '$lib/components/ui';
	import { PageShell, PageHead, PageSection, CtaBand } from '$lib/components/page';
	import { BRAND as BRAND_NL } from '$lib/constants/brand';
	import { PRICE_GROUPS as PRICE_GROUPS_NL } from '$lib/content/tarieven';
	import { reveal } from '$lib/actions/reveal';
	import type { PageData } from './$types';
	const BRAND = tx(BRAND_NL);
	const PRICE_GROUPS = tx(PRICE_GROUPS_NL);

	let { data }: { data: PageData } = $props();

	const nameOf = (slug: string) => BRAND.services.find((s) => s.slug === slug)?.name ?? slug;
</script>

<Breadcrumbs items={data.crumbs} />

<PageShell>
	<PageHead
		eyebrow={t('Tarieven')}
		lead={t(
			'Alle behandelingen, hun duur en hun tarief op een rij. De tarieven zijn inclusief btw.'
		)}
	>
		{t('Tarieven en behandelingen')}
	</PageHead>

	{#each PRICE_GROUPS as group (group.id)}
		<PageSection id={group.id} title={group.title}>
			<table class="prices">
				<thead>
					<tr>
						<th scope="col">{t('Behandeling')}</th>
						<th scope="col">{t('Duur')}</th>
						<th scope="col">{t('Tarief')}</th>
					</tr>
				</thead>
				<tbody>
					{#each group.rows as row (row.label ?? row.slug)}
						<tr>
							<th scope="row">
								<a class="link-underline" href={lhref(`/diensten/${row.slug}`)}>
									{row.label ?? nameOf(row.slug)}
								</a>
							</th>
							<td>{row.duration}</td>
							<td>€{row.price}</td>
						</tr>
					{/each}
				</tbody>
			</table>
			{#if group.note}
				<p class="tarieven__body" use:reveal>{group.note}</p>
			{/if}
			{#if group.id === 'clearing'}
				<div class="tarieven__stack" use:reveal>
					<p class="tarieven__body">
						{t('Het complete traject bestaat uit een Clearing, gevolgd door twee activaties.')}
					</p>
					<p class="tarieven__body">
						{t(
							'De Clearing vormt altijd de eerste stap. De sessies kunnen afzonderlijk worden geboekt of als compleet traject worden afgenomen.'
						)}
					</p>
					<p class="tarieven__body">
						{t(
							'Het volledige traject kan op één dag plaatsvinden of worden verdeeld over meerdere afspraken.'
						)}
					</p>
					<p class="tarieven__body">
						{t(
							'Bij het boeken van het complete traject ontvang je €30 voordeel ten opzichte van drie losse sessies.'
						)}
					</p>
				</div>
			{/if}
		</PageSection>
	{/each}

	<PageSection id="aan-huis" title={t('Behandelingen aan huis')}>
		<div class="tarieven__stack" use:reveal>
			<p class="tarieven__body">
				{t('Naast behandelingen in de praktijkruimte zijn ook sessies aan huis mogelijk.')}
			</p>
			<p class="tarieven__body">
				{t(
					'Hiervoor worden reiskosten van €0,35 per gereden kilometer berekend, inclusief de heen- en terugreis.'
				)}
			</p>
			<p class="tarieven__body">{t('De totale kosten worden vooraf afgestemd.')}</p>
		</div>
	</PageSection>

	<PageSection id="btw" title={t('Btw')}>
		<p class="tarieven__body" use:reveal>
			{t(
				'De genoemde tarieven zijn consumentenprijzen inclusief btw, uitgaande van het reguliere btw-tarief van 21%.'
			)}
		</p>
	</PageSection>

	<CtaBand
		id="kennismaken"
		title={t('Vrijblijvende kennismaking')}
		lead={t(
			'Een kennismakingsgesprek van 30 minuten is kosteloos en vrijblijvend. Tijdens dit gesprek bespreken we jouw wensen en kijken we samen welke behandeling bij jou past.'
		)}
		label={t('Plan een kennismaking')}
		href={lhref('/contact')}
		note={BRAND.disclaimer}
	/>
</PageShell>

<style>
	.prices {
		width: 100%;
		table-layout: fixed; /* the same columns in all three tables */
		border-collapse: collapse;
		font-family: var(--font-body);
		font-size: var(--fs-body);
		color: var(--color-fg-forest);
	}

	.prices th,
	.prices td {
		padding: var(--space-3) 0;
		border-bottom: 1px solid color-mix(in srgb, var(--brand-border) 20%, transparent);
		font-weight: var(--font-weight-light);
		text-align: left;
		vertical-align: top;
	}

	.prices thead th {
		font-size: var(--fs-body-sm);
		color: var(--color-text-subtle);
	}

	.prices thead th:nth-child(2) {
		width: 9rem;
	}

	.prices thead th:nth-child(3) {
		width: 3.5rem;
	}

	.prices td,
	.prices thead th + th {
		padding-left: var(--space-4);
		white-space: nowrap;
	}

	.prices td:last-child,
	.prices thead th:last-child {
		text-align: right;
	}

	.prices + .tarieven__body,
	.prices + .tarieven__stack {
		margin-top: var(--space-5);
	}

	.tarieven__body {
		margin: 0;
		font-family: var(--font-body);
		font-size: var(--fs-body);
		font-weight: var(--font-weight-light);
		line-height: var(--line-height-loose);
		color: var(--color-text-subtle);
	}

	.tarieven__stack {
		display: grid;
		gap: var(--space-3);
	}

	/* Phones (2026-11-13). The fixed 9rem + 3.5rem columns left the treatment column
	   narrower than a single word on a phone, and wider still with the phone's text
	   size turned up, so "Mahatma" ran into "30 minuten" (her screenshot). Below
	   640px each row stacks: the treatment on its own line, duration and price on the
	   line under it. The column headers stay in the markup for screen readers and
	   crawlers, visually hidden, since "30 minuten" and "€45" say what they are. */
	@media (max-width: 639.98px) {
		.prices {
			table-layout: auto;
		}

		.prices thead {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}

		.prices tbody tr {
			display: grid;
			grid-template-columns: 1fr auto;
			column-gap: var(--space-4);
			row-gap: var(--space-1);
			padding: var(--space-3) 0;
			border-bottom: 1px solid color-mix(in srgb, var(--brand-border) 20%, transparent);
		}

		.prices tbody th,
		.prices tbody td {
			display: block;
			padding: 0;
			border-bottom: 0;
			min-width: 0;
		}

		.prices tbody th {
			grid-column: 1 / -1;
			overflow-wrap: anywhere;
		}

		.prices tbody td {
			color: var(--color-text-subtle);
		}

		.prices tbody td:last-child {
			color: var(--color-fg-forest);
		}
	}

	@media (min-width: 1100px) {
		.prices,
		.tarieven__body {
			font-size: var(--fs-body-lg);
		}
	}
</style>
