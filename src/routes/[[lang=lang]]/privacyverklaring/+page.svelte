<script lang="ts">
	import { t, lhref, tx } from '$lib/i18n/t';
	/**
	 * Privacyverklaring.
	 *
	 * Written against the AVG (GDPR) as it applies to this practice specifically,
	 * not from a generic template: the form collects klachten — health data —
	 * which is a bijzonder persoonsgegeven under Art. 9, so the lawful basis is
	 * uitdrukkelijke toestemming and it has to be named as such. A template that
	 * only mentions "naam en e-mailadres" would understate what actually happens
	 * here.
	 *
	 * The last open cells (TransIP access from outside the EU, the retention
	 * period for treatment notes) were filled on 2026-11-30: TransIP is Dutch and
	 * keeps the mailbox in the Netherlands, and notes follow the WGBO's 20 years.
	 */
	import { LegalDoc } from '$lib/components/ui';
	import { BRAND as BRAND_NL } from '$lib/constants/brand';
	import { LEGAL_LAST_UPDATED } from '$lib/legal/meta';
	import type { PageData } from './$types';
	const BRAND = tx(BRAND_NL);

	let { data }: { data: PageData } = $props();
</script>

<LegalDoc
	title={t('Privacyverklaring')}
	lead={t(
		'Je vertrouwt me met gevoelige informatie. Hieronder staat precies welke gegevens ik verwerk, waarom, hoe lang ik ze bewaar en wat je rechten zijn.'
	)}
	lastUpdated={LEGAL_LAST_UPDATED}
	crumbs={data.crumbs}
>
	<h2>{t('1. Wie is verantwoordelijk voor jouw gegevens?')}</h2>
	<p>
		{t('De verwerkingsverantwoordelijke is')}
		{BRAND.legalName}{t(', ingeschreven bij de Kamer van Koophandel onder nummer')}
		{BRAND.kvk}{t('. De praktijk wordt gevoerd door')}
		{BRAND.practitionerFullName}{t('. Je bereikt mij op')}
		<a href="mailto:{BRAND.email}">{BRAND.email}</a>
		{t('en op')}
		{BRAND.phoneDisplay}{t('; het inschrijvingsadres van de onderneming staat in de')}
		<a href={lhref('/algemene-voorwaarden')}>{t('algemene voorwaarden')}</a>.
	</p>
	<p>
		{t('Heb je een vraag over je gegevens? Mail dan naar')}
		<a href="mailto:{BRAND.email}">{BRAND.email}</a>{t(
			'. Ik beantwoord privacyvragen zelf; er is geen aparte functionaris voor gegevensbescherming, omdat de praktijk daar niet toe verplicht is.'
		)}
	</p>

	<h2>{t('2. Welke gegevens verwerk ik?')}</h2>

	<h3>{t('Contactformulier')}</h3>
	<p>
		{t(
			'Wanneer je het contactformulier invult, verwerk ik je naam, e-mailadres, het telefoonnummer dat je eventueel achterlaat, en de inhoud van je bericht.'
		)}
	</p>

	<h3>{t('Het plannen van een kennismaking')}</h3>
	<p>
		{t(
			'Bij het plannen van een afspraak verwerk ik je naam, e-mailadres, de gekozen datum en tijd, en de klachten of hulpvraag die je zelf omschrijft.'
		)}
	</p>

	<h3>{t('Tijdens en na een behandeling')}</h3>
	<p>
		{t(
			'Voor een behandeling heb ik gegevens over je gezondheid nodig: je klachten, relevante medische voorgeschiedenis, medicijngebruik en hoe je op eerdere sessies hebt gereageerd. Ik leg hiervan beknopte aantekeningen vast, zodat een vervolgsessie op de vorige kan aansluiten.'
		)}
	</p>

	<h3>{t('Websitebezoek')}</h3>
	<p>
		{t(
			'Deze website plaatst geen cookies, gebruikt geen trackers en houdt geen bezoekstatistieken bij. Daarom vind je op deze site ook geen cookiebanner.'
		)}
	</p>

	<h2>{t('3. Gegevens over je gezondheid')}</h2>
	<p>
		{t(
			'Klachten, medicijngebruik en alles wat je me over je lichaam of je geschiedenis vertelt, zijn'
		)}
		<strong>{t('bijzondere persoonsgegevens')}</strong>
		{t('in de zin van artikel 9 AVG. Daar geldt een strenger regime voor, en dat neem ik serieus:')}
	</p>
	<ul>
		<li>
			{t('Ik verwerk ze uitsluitend op basis van jouw')}
			<strong>{t('uitdrukkelijke toestemming')}</strong>{t(
				', die je geeft door ze aan mij te verstrekken en die je op elk moment weer kunt intrekken.'
			)}
		</li>
		<li>{t('Ik deel ze niet met derden, tenzij jij daar zelf schriftelijk om vraagt.')}</li>
		<li>
			{t(
				'Ik bewaar ze gescheiden van gewone contactgegevens en niet langer dan nodig is (zie punt 6).'
			)}
		</li>
	</ul>
	<p>
		{t(
			'Vul in het formulier alleen in wat je op dat moment kwijt wilt. De rest bespreken we liever persoonlijk dan per e-mail.'
		)}
	</p>

	<h2>{t('4. Waarom verwerk ik ze, en op welke grondslag?')}</h2>
	<div class="legal-table-wrap">
		<table>
			<thead>
				<tr>
					<th scope="col">{t('Doel')}</th>
					<th scope="col">{t('Gegevens')}</th>
					<th scope="col">{t('Grondslag (AVG)')}</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td data-label={t('Doel')}>{t('Reageren op je bericht')}</td>
					<td data-label={t('Gegevens')}>{t('Naam, e-mail, telefoon, bericht')}</td>
					<td data-label={t('Grondslag (AVG)')}>{t('Toestemming (art. 6 lid 1 sub a)')}</td>
				</tr>
				<tr>
					<td data-label={t('Doel')}>{t('Een afspraak inplannen en bevestigen')}</td>
					<td data-label={t('Gegevens')}>{t('Naam, e-mail, datum en tijd')}</td>
					<td data-label={t('Grondslag (AVG)')}
						>{t('Uitvoering van de overeenkomst (art. 6 lid 1 sub b)')}</td
					>
				</tr>
				<tr>
					<td data-label={t('Doel')}>{t('Een behandeling veilig en passend uitvoeren')}</td>
					<td data-label={t('Gegevens')}>{t('Gezondheidsgegevens, aantekeningen')}</td>
					<td data-label={t('Grondslag (AVG)')}
						>{t('Uitdrukkelijke toestemming (art. 9 lid 2 sub a)')}</td
					>
				</tr>
				<tr>
					<td data-label={t('Doel')}>{t('Facturatie en administratie')}</td>
					<td data-label={t('Gegevens')}>{t('Naam, adres, factuurgegevens')}</td>
					<td data-label={t('Grondslag (AVG)')}
						>{t('Wettelijke verplichting (art. 6 lid 1 sub c)')}</td
					>
				</tr>
			</tbody>
		</table>
	</div>

	<h2>{t('5. Wie krijgt jouw gegevens nog meer te zien?')}</h2>
	<p>
		{t(
			'Ik verkoop je gegevens niet en gebruik ze niet voor reclame. Voor het draaien van de website en het versturen van e-mail schakel ik een klein aantal dienstverleners in. Met elk van hen is een verwerkersovereenkomst gesloten, en ze verwerken je gegevens uitsluitend in mijn opdracht.'
		)}
	</p>
	<div class="legal-table-wrap">
		<table>
			<thead>
				<tr>
					<th scope="col">{t('Verwerker')}</th>
					<th scope="col">{t('Waarvoor')}</th>
					<th scope="col">{t('Waar staan de gegevens')}</th>
					<th scope="col">{t('Toegang van buiten de EU')}</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td data-label={t('Verwerker')}>{t('Vercel')}</td>
					<td data-label={t('Waarvoor')}>{t('Hosting van de website en het formulierverkeer')}</td>
					<td data-label={t('Waar staan de gegevens')}>{t('Europese Unie (regio Frankfurt)')}</td>
					<td data-label={t('Toegang van buiten de EU')}>{t('Ja — Verenigde Staten')}</td>
				</tr>
				<tr>
					<td data-label={t('Verwerker')}>{t('Resend')}</td>
					<td data-label={t('Waarvoor')}
						>{t('Afleveren van formulierinzendingen en bevestigingsmails')}</td
					>
					<td data-label={t('Waar staan de gegevens')}>{t('Europese Unie (regio Ierland)')}</td>
					<td data-label={t('Toegang van buiten de EU')}>{t('Ja — Verenigde Staten')}</td>
				</tr>
				<tr>
					<td data-label={t('Verwerker')}>{t('Supabase')}</td>
					<td data-label={t('Waarvoor')}>
						{t(
							'Het vastleggen van bezette afspraakmomenten. Hierin staan alleen de datum, de tijd en de status van een aanvraag — geen naam, geen e-mailadres en niets over je klacht.'
						)}
					</td>
					<td data-label={t('Waar staan de gegevens')}>{t('Europese Unie (regio Ierland)')}</td>
					<td data-label={t('Toegang van buiten de EU')}>{t('Ja — Verenigde Staten')}</td>
				</tr>
				<tr>
					<td data-label={t('Verwerker')}>{t('TransIP')}</td>
					<td data-label={t('Waarvoor')}>{t('De mailbox waarin je bericht binnenkomt')}</td>
					<td data-label={t('Waar staan de gegevens')}>{t('Nederland')}</td>
					<td data-label={t('Toegang van buiten de EU')}>{t('Nee')}</td>
				</tr>
			</tbody>
		</table>
	</div>
	<p>
		{t(
			'Buiten deze partijen deel ik gegevens alleen wanneer ik daar wettelijk toe verplicht word, bijvoorbeeld door de Belastingdienst.'
		)}
	</p>

	<h3>{t('Doorgifte buiten de Europese Unie')}</h3>
	<p>
		{t(
			"De opslag gebeurt in de Europese Unie, in de regio's die hierboven staan. Toch is dat niet het hele verhaal, en ik vind dat je het volledige verhaal hoort te krijgen: Vercel, Resend en Supabase zijn bedrijven van buiten de EU. Voor onderhoud, ondersteuning en storingen kunnen zij vanuit de Verenigde Staten bij gegevens komen. Dat is een doorgifte naar een land buiten de EU."
		)}
	</p>
	<p>
		{t('Voor elk van deze partijen gelden de')}
		<strong>{t('modelcontractbepalingen van de Europese Commissie')}</strong>
		{t(
			'(de standaardcontractbepalingen uit besluit 2021/914). Dat is het instrument dat de AVG hiervoor voorschrijft: het verplicht de partij in het buitenland tot hetzelfde beschermingsniveau als hier geldt, en geeft jou rechten die je ook tegenover die partij kunt inroepen.'
		)}
	</p>
	<p>
		{t('Om die reden staat er in de database die de afspraakmomenten bijhoudt')}
		<strong>{t('bewust niets persoonlijks')}</strong>{t(
			'. Je naam, je e-mailadres en je omschrijving van je klacht worden daar niet opgeslagen — die reizen alleen mee in de e-mail naar mij. Wat je over je gezondheid schrijft is een bijzonder persoonsgegeven, en daar hoort de kortste weg bij.'
		)}
	</p>

	<h2>{t('6. Hoe lang bewaar ik ze?')}</h2>
	<dl>
		<dt>{t('Berichten via het contactformulier')}</dt>
		<dd>{t('Tot maximaal 12 maanden nadat het contact is afgerond.')}</dd>

		<dt>{t('Afspraakgegevens van een kennismaking die niet doorging')}</dt>
		<dd>{t('Tot maximaal 6 maanden na de geplande datum.')}</dd>

		<dt>{t('Behandelaantekeningen en gezondheidsgegevens')}</dt>
		<dd>
			{t(
				'20 jaar na de laatste behandeling. Dat is de bewaartermijn die de Wet op de geneeskundige behandelingsovereenkomst (WGBO) aanhoudt.'
			)}
		</dd>

		<dt>{t('Facturen en administratie')}</dt>
		<dd>{t('7 jaar, op grond van de fiscale bewaarplicht.')}</dd>

		<dt>{t('Bezoekstatistieken')}</dt>
		<dd>{t('Geaggregeerd en niet herleidbaar tot een persoon, dus zonder bewaartermijn.')}</dd>
	</dl>

	<h2>{t('7. Hoe zijn ze beveiligd?')}</h2>
	<p>
		{t(
			'De website is uitsluitend via een versleutelde verbinding (HTTPS) bereikbaar en dwingt dat ook af. Formulierinzendingen worden versleuteld verzonden. Aantekeningen op papier bewaar ik achter slot; digitale bestanden staan op een apparaat met schijfversleuteling en een wachtwoord. Ik ben de enige die er toegang toe heeft.'
		)}
	</p>

	<h2>{t('8. Welke rechten heb je?')}</h2>
	<p>{t('Op grond van de AVG heb je het recht om:')}</p>
	<ul>
		<li>{t('in te zien welke gegevens ik van je heb;')}</li>
		<li>{t('onjuiste gegevens te laten corrigeren;')}</li>
		<li>{t('je gegevens te laten verwijderen;')}</li>
		<li>{t('de verwerking te laten beperken;')}</li>
		<li>
			{t('je gegevens in een gangbaar bestandsformaat te ontvangen of over te laten dragen;')}
		</li>
		<li>{t('bezwaar te maken tegen de verwerking;')}</li>
		<li>
			{t(
				'een eerder gegeven toestemming in te trekken — dat kan altijd, en het raakt niet aan de rechtmatigheid van wat daarvoor al is verwerkt.'
			)}
		</li>
	</ul>
	<p>
		{t('Een verzoek stuur je naar')} <a href="mailto:{BRAND.email}">{BRAND.email}</a>{t(
			'. Ik reageer binnen vier weken. Om te voorkomen dat ik gegevens aan de verkeerde persoon geef, kan ik je vragen je te identificeren.'
		)}
	</p>

	<h2>{t('9. Klachten')}</h2>
	<p>
		{t(
			'Vind je dat ik niet zorgvuldig met je gegevens omga, laat het me dan eerst weten — dan los ik het liefst zelf op. Je hebt daarnaast altijd het recht een klacht in te dienen bij de Autoriteit Persoonsgegevens via'
		)}
		<a href="https://autoriteitpersoonsgegevens.nl" rel="noopener"
			>{t('autoriteitpersoonsgegevens.nl')}</a
		>.
	</p>

	<h2>{t('10. Wijzigingen')}</h2>
	<p>
		{t(
			'Verandert de praktijk of de manier waarop gegevens verwerkt worden, dan pas ik deze verklaring aan. De datum bovenaan deze pagina geeft aan wanneer de tekst voor het laatst is gewijzigd.'
		)}
	</p>
</LegalDoc>
