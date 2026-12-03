# TODO — the single live backlog

One list, so nothing has to be remembered. Started **2026-08-21** because work has
jumped between the contact form, a pre-launch audit, the page list and a redesign
brief, and the open threads were living in three different places.

- `HANDOFF.md` — background: how things got built, and why. Not a task list.
- `.planning/` — the GSD phase artifacts.
- **This file** — what is still open, and who can do it.

Work happens on short branches off `main`, one PR each, merged when CI is green.
(Updated 2026-11-24; this used to name `claude/trinity-redesign-frames`.)

**Test counts and route lists used to be written out here and went stale within a
week.** They are not repeated any more: `npm test` reports the counts, and
`tests/unit/todo-freshness.test.ts` fails if the published-route list below stops
matching `src/lib/constants/routes.ts`. The rule for this file is that anything a
machine can check is checked, and anything it cannot is dated.

---

## 0. Where we actually left off

**Stand 2026-11-30 (branch `claude/trinity-i18n-en`, not live until Jay approves the screenshots).**
English version: every page also at `/en/…`, translations in `src/lib/i18n/en.json`
(keyed by the Dutch text; see `src/lib/i18n/index.ts`), NL/EN switch in the bar, hreflang
in the head and the sitemap. `npm run audit:i18n` (in CI) fails on untranslated text or a
link out of `/en`. The last four legal placeholders were filled from her earlier answers
and CAT Collectief (from 2027) is on the site; see §0a "Ingevuld op 30-11".

**Stand 2026-11-24.** The site is live and up to date on `main`. What is left is almost
all content from Brigitte (§0a) plus a few account steps for Jay (§3). Recent:

- **#35 (2026-10-30):** the band under the hero shows Geest / Lichaam / Ziel instead of
  the 8+ / 65+ / ∞ figures; the homepage Over mij reads "Mijn reis naar bewustwording."
  with her new intro.
- **#44 (2026-11-13):** her report that prices and names ran into each other on a phone.
  `/tarieven` rows now stack below 640px, and long button labels wrap instead of making
  the page scroll sideways. All 20 pages were swept at 320, 390, 820 and 1366, and at 360
  with all text 30% larger, for overlapping text, sideways scroll and text past the edge.
  Nothing left after the fix. The sweep script is not in the repo; worth adding as a spec.

| Thread | State |
|---|---|
| **Homepage contact form + date planner** | **Finished and pushed.** Three-step wizard, square tiles at every width, both panels locked to one height, mobile-first. Cal.com dropped; the site owns booking. Nothing outstanding in the component itself. |
| **Pre-launch audit** | **Done.** CSP, security headers, self-hosted fonts, stubs out of the sitemap and noindexed, custom 404. |
| **Page list / sitemap** | **20 routes** in `src/lib/constants/routes.ts`, **18 published** as of 2026-11-24 (`/reviews` graduated that day). Eleven graduated on 2026-09-09: the seven modalities under `/diensten/`, their `/diensten` index, `/behandelingen`, `/werkwijze` and `/contact`. On 2026-09-18 `/faq` merged into `/contact#faq` (301) and `/blog` was dropped. Two are still stubs — `/over-mij`, `/artikelen` — noindexed and out of the sitemap until they carry something. |
| **Legal pages + OG image + favicons + Plausible** | **Done and pushed.** |
| **Booking approval + slot blocking** | **Live.** A requested slot greys out at once; she approves or declines from her inbox; approval sends a calendar invite, a decline reopens the slot. Supabase holds only date, time and status — no name, e-mail or klachten. |
| **Homepage redesign** | **Hero, Werkwijze, nav glass and the button colour are built and on `main`** (checked 2026-11-24; the "uncommitted" below is history). Still open: paper texture, Behandelingen images for Gold Healing, Spinal Touch and BRTT, contact illustrations. Original note: **Moved to Figma 2026-10-23** (file "Trinity Healing", team JW). Feedback from Rowin and Brigitte, the new illustration style and the order of work are in §15. The site follows once a section is approved in Figma. **Werkwijze approved 2026-10-24** (full-card images, site green, paper texture); **Hero approved 2026-10-24** (two overflowing images, watercolour text wash). **Both built in code 2026-10-24, plus nav blur and the Frame 49 button — uncommitted, waiting for Jay's OK** (see "Built in code" in §15). Next: Jay's verdict on the Behandelingen images, then Over mij. |
| **Subpage grid** | **Done 2026-09-09.** Every page's breadcrumb and `<h1>` now share a left edge with the footer; the reading measure moved to the children. `tests/integration/page-grid.spec.ts` holds it. |
| **Page titles** | **Fixed 2026-09-09.** Eleven shipped the brand name twice (76–88 chars, of which Google shows ~60) because `Head.svelte` appended it to a title that already had it. All 20 are now 48–62 with the brand once, in one spelling. |

**Live since 2026-08-24** on `trinitybreathhealing.nl`, with mail wired through Resend. What is left is content, not plumbing.

---

## 0a. Voor Brigitte — vragen en wat ik anders heb gedaan

Everything only she can answer, one list, in her language so it can be sent as is.
Started 2026-11-01 from her WhatsApp of 31-10 and her form. Strike items here as they
come back. This replaces asking from memory; `.planning/notes/VAN-BRIGITTE.md` is older.

### Ingevuld op 30-11 (Jay: aannames uit haar eerdere antwoorden, Brigitte niet benaderen)

Alle zichtbare open plekken zijn weg. Wat ik heb aangenomen, zodat het kan worden nagekeken:

- **Niet verschijnen zonder bericht** (voorwaarden art. 5): "dan kan de praktijk het
  volledige tarief in rekening brengen". Aanname: "kan", niet "zal"; ze wil geen borg en
  alleen optreden bij misbruik.
- **Klachten** (art. 10): de klachtenregeling van CAT Collectief, "lidmaatschap per 2027".
  CAT staat ook op `/over-mij` (Jay: zet het erop zoals het is).
- **TransIP, toegang van buiten de EU**: "Nee". Aanname: Nederlands bedrijf, mailbox in NL.
  Technisch nog te bevestigen (Jay en ik).
- **Bewaartermijn behandelaantekeningen**: 20 jaar na de laatste behandeling (WGBO).
- **Beltijden** blijven 09:00–17:00 (stond er al; geen antwoord van haar).
- **Niet in te vullen uit haar antwoorden, terug naar dit dossier:** `/artikelen` heeft geen
  artikelen. De pagina blijft een noindex-stub ("Nog niets te lezen") tot er een stuk is.
  `/over-mij` blijft noindex (Jay, 24-11), al heeft de pagina geen open plekken meer.

### Stand 24-11: wat Jay eerst met Brigitte moet bevestigen

Uit haar WhatsApp, maar bewust **niet** op de site gezet (Jay, 2026-11-24): haar appjes zijn
haar woorden, geen geverifieerde medische of juridische bron. Klinische en juridische tekst
blijft zoals hij was tot Jay of Brigitte het bevestigt.

- [x] **CAT Collectief.** *Op de site sinds 30-11 als "lidmaatschap per 2027" (Jay).* Haar woorden (10-11, 17:12–18:22): "ik heb me aangemeld bij Cat",
      "CAT Collectief", "Ik heb de cat voor 2027". Te bevestigen: is ze nu lid, of gaat het
      lidmaatschap pas in 2027 in? Tot dan blijven de klachtenregeling in
      `/algemene-voorwaarden` (artikel 10) en de beroepsvereniging op `/over-mij` open.
- [ ] **`/over-mij` blijft noindex** (en `kind: 'stub'`) tot het lidmaatschap en de open
      juridische punten bevestigd zijn. Haar verhaal staat er al; alleen de
      beroepsvereniging ontbreekt.
- [ ] **Annuleren binnen 24 uur.** De tekst in artikel 5 is ongewijzigd, inclusief de
      `<Todo>` voor de termijn. Bron nodig van Brigitte: wat kost afzeggen binnen 24 uur als er
      nog niets betaald is? (De eerdere notitie "24 uur bevestigd 29-08" in §1 is niet als bron
      terug te vinden en is daarom niet gebruikt.)
- [ ] **Cranio en contra-indicaties.** Haar woorden (10-11, 07:27): "De contra indicaties zijn
      er niet voor cranio." Niet als claim gepubliceerd. De disclaimer noemt Cranio nog samen
      met BRTT ("bespreken we tijdens de kennismaking"), terwijl BRTT een eigen lijst met TRB
      heeft. Laten bevestigen hoe dit er moet staan.
- [ ] **Leeftijden** (kaart "Kinderen en gezinnen" en de FAQ, al live sinds 11-11): staan er
      als beleid van de praktijk. Laten bevestigen dat dat zo bedoeld is, niet als
      veiligheidsadvies.
- [ ] **Mailbox** voor de privacyverklaring (info@ of Gmail): geen expliciete keuze van haar.
- [x] **Bewaartermijn** aantekeningen van behandelingen. *30-11: 20 jaar (WGBO), aanname.*
- [ ] **Vijf veelgestelde vragen** van cliënten met haar antwoorden.
- [ ] **Portretfoto** (is de huidige echt zij?) en eventueel een foto van de praktijkruimte.
- [ ] **Beltijden** (nu 09:00–17:00 als gok in `BRAND.phoneHours`).
- [ ] **Kaarten:** welke tekst "Onrust en overprikkeling" vervangt, en waar ze de Clearing-kaart mist.
- [ ] **Spinal Touch:** gelden de contra-indicaties voor elke sessie of alleen bij aurawerk? En
      de kaart "Angst en somberheid" (Spinal Touch en TRB bij antidepressiva).
- [ ] Inhoud van haar verwijderde WhatsApp-berichten is niet te achterhalen.

Wel gedaan op 24-11: **`/reviews`** staat live met drie reviews (Ero, Ragne, Marvin), letterlijk
zoals Marvin ze op 17-11 namens hen mailde, alleen voornamen, en Brigitte bevestigde in WhatsApp
dat hij ze stuurde. Footer "Lezen" linkt ernaar. Al eerder live en nagekeken op `main`: de kaart
Kinderen en gezinnen, de gezondheidsverklaring ter plekke (pagina's en bevestigingsmail), de
Meet-link, de tekst onderaan `/diensten` en haar Werkwijze-correcties van 10-11.

### Vragen van 9-11, stand 11-11

Haar WhatsApp van 10-11 (06:37 tot 22:59) is verwerkt in 261111-b10. Berichten terug:
`.planning/notes/brigitte-2026-11-11/BERICHTEN.md`. Nog open:

- [ ] **6. Welke kaart?** Ze vroeg om een foto (10-11, 07:22). Screenshot van de kaart
      "Overprikkeling en hooggevoeligheid" gaat mee in de berichten van 11-11; daarna moet
      ze zeggen of haar tekst "Onrust en overprikkeling" (6-11) die vervangt.
- [x] **Meet-link: Jay zet hem in Vercel.** *Gedaan 11-11.* Ze stuurde hem op 10-11, 21:57:
      `https://meet.google.com/kym-dfsy-ccd`. Zie §0 voor `MEET_URL`.
- [ ] **Clearing-kaarten "overal".** Geen antwoord op vraag 4 van 9-11. Waar mist ze hem?
- [ ] **TransIP-wachtwoord** stond in WhatsApp (10-11, 22:17). Gevraagd om het te veranderen.

Beantwoord op 10-11: "aangekleed" mag eruit (gedaan); stap 4 vanaf "Ik geef je, waar nodig"
weg (gedaan); BRTT vanaf 6 jaar, Spinal Touch en Cranio alle leeftijden, ouder altijd erbij,
Gold Healing als gezin vanaf 12 (kaart "Kinderen en gezinnen" op /behandelingen, FAQ);
contra-indicaties: één lijst voor BRTT en TRB, geen voor Cranio; de gezondheidsverklaring
tekent ze ter plekke (pagina's en bevestigingsmail aangepast); nieuwe stap 5 en Mahatma
"Wat brengt het jou?" in alinea's; Kennismaken-band op /werkwijze en /diensten.

Beantwoord op 8-11: adres mag erop (alleen werkadres, de kamer van haar fysio op zaterdag);
kennismaking ook telefonisch, langskomen als iemand meteen een behandeling wil; Spinal
Touch-lijst vervangen door haar eigen lijst; Cranio en Spinal Touch voor alle leeftijden;
BRTT is Body Remembers Trauma Therapy; TRB €99; Cranio kan niet op afstand.

Bewust anders dan haar bericht, terug te schrijven: de kop blijft "Wat is …?" in plaats van
"Wat het is" (vraagkoppen worden beter opgepikt door Google en AI); bij Rasterenergie staat
haar eigen tekst in zijn geheel, niet de Google-tekst; "Raster Energie" heet op de site
overal Rasterenergie, zoals ze op 2-11 koos.

Beantwoord door haar berichten van 1–6 november: de naam is **Rasterenergie** (en **Gold
Healing**); op afstand kunnen alleen Mahatma, Gold Healing en Rasterenergie, dus Clearing
niet; Gold Healing, Spinal Touch, BRTT en TRB hebben nieuwe kaartteksten (Cranio nog niet);
haar nieuwe zorgzin staat nu op elke pagina en vervangt het samengevoegde blok hieronder.
Reiskosten staan al op /tarieven (€0,35 per km), dus die vraag vervalt.

### Wat ik niet heb gedaan, en waarom

- [ ] **Over mij, "Wat ik doe" blijft staan.** Die links naar je behandelingen helpen Google en AI-zoekmachines begrijpen wat je doet. Dat het ook bij Diensten staat is geen probleem.
- [ ] **Over mij, "Waar ik werk" en "Belangrijk om te weten" blijven staan.** Dit is de pagina waar mensen beslissen of ze je vertrouwen, en de melding dat een behandeling geen reguliere zorg vervangt hoort daar ook.
- [ ] **De medicijnnamen uit je TRB-lijst staan niet op de site.** Die horen in de intake. Op de site staat: "Gebruik je medicatie? Bespreek dit vooraf met mij."
- [ ] **"Neussprays even een weekje mee stoppen" staat er zo niet.** De disclaimer zegt dat niemand zelf met medicatie stopt, dus de site zegt nu dat neusspray wordt afgeraden en dat ze het vooraf aangeven, dan kijken jullie samen wat past.
- [ ] **Clearing: "Wat ontstaat is" is "Wat kan ontstaan" geworden**, met "Dit verschilt per persoon." erachter. Een gezondheidsresultaat mag je niet als zekerheid beloven.
- [ ] **Kaart Pijn: de zin "Bij fysieke klachten ga je altijd eerst naar de huisarts." blijft staan**, achter je nieuwe tekst. De kaart noemt hoofdpijn en migraine, en die wil je eerst door een arts laten bekijken.
- [x] *(Vervangen 7-11 door haar nieuwe zorgzin.)* **Je twee teksten over aanvullende zorg zijn één blok geworden** ("Aanvullende ondersteuning", met "Ik stel geen diagnoses" erin), omdat dezelfde boodschap anders twee keer op één pagina stond.

### Behandelingen en namen

- [x] Raster: heet het **Raster Energie** (zoals nu op de site) of **Raster Healing / Rasterhealing** (zoals in je prijslijst en je nieuwe plaatje)? *Rasterenergie, 2-11.*
- [x] BRTT: staat het voor **Body Release Trauma Therapy** (op de site) of **Body Remembers Trauma Therapy** (in je prijslijst)? *Body Remembers, 8-11.*
- [x] Kan Clearing & Ascensie ook **op afstand**? Je noemde alleen Mahatma, Gold en Raster. *Nee, 2-11.*
- [ ] Kunnen **alle** behandelingen aan huis, ook TRB en Clearing & Ascensie?
- [x] De draaiende kaarten: je hebt Mahatma en Raster doorgegeven. Zijn **Goldhealing, Cranio, Spinal Touch, BRTT en TRB** qua tekst goed zo, of komen die nog? *Alles binnen 1-11, Cranio op 8-11.*
- [ ] **Afbeeldingen op de kaarten.** Mahatma, Raster en Clearing & Ascensie hebben nu de nieuwe stijl: sierlijke lijnen, en op Mahatma en Raster jouw eigen ontwerp als basis, zonder de gloed zodat ze bij de andere kaarten passen. Goldhealing, Spinal Touch en BRTT zijn in vergelijking dun en stil. Wil je dat ik die drie ook in deze stijl laat maken? Goede afbeeldingen voor een website maken kost geld: Google rekent ongeveer $0,13 per gemaakte afbeelding (Nano Banana Pro, prijs van november 2026), en meestal zijn er een paar pogingen per afbeelding nodig. Die kosten komen op de factuur.
- [ ] Je hebt 8 berichten verwijderd. Stond daar **nog iets in** dat moet veranderen?

### Contra-indicaties en veiligheid

- [x] Welke contra-indicaties gelden voor **Cranio & Fascia Unwinding**? *Geen, 10-11.*
- [x] Welke contra-indicaties gelden voor **BRTT**? *Dezelfde lijst als TRB, 10-11.*
- [ ] Je Spinal Touch-lijst begint met "werk je ook in de aura". Geldt de lijst voor **elke** Spinal Touch-sessie, of alleen als je ook in de aura werkt? Nu staat hij voor alle sessies.
- [ ] **Blijf hierom vragen.** De kaart **Angst en somberheid** verwijst naar Spinal Touch en TRB, terwijl die bij angstremmers, antidepressiva of ernstige psychische klachten worden afgeraden. Moeten die twee van de kaart af? Tot haar antwoord blijven de tags staan.
- [x] Kinderen en gezinnen: welke behandelingen, vanaf welke leeftijd? *10-11: Spinal Touch en Cranio alle leeftijden, BRTT vanaf 6, ouder altijd erbij, Gold Healing als gezin vanaf 12. Kaart en FAQ gebouwd in PR #41.*
- [ ] Welke **vragen** moeten in de intakevragenlijst bij de bevestigingsmail? Mag ik je Spinal Touch-intake als basis gebruiken?

### Voorwaarden en privacy

- [ ] Annuleren: je schrijft dat "het betaalde bedrag" wordt meegenomen, maar cliënten betalen ná de behandeling. Wat moet er staan als iemand binnen 24 uur annuleert en nog niets heeft betaald?
- [ ] Word je nog lid van **CAT**, of wil je een andere beroepsvereniging? Tot die tijd staat er geen klachtenregeling in de voorwaarden. Wettelijk moet je als zorgaanbieder er een hebben, dus dit is belangrijk.
- [ ] Hoe lang wil je **aantekeningen** van behandelingen bewaren?
- [ ] Welke **mailbox** gebruik je voor de praktijk, Gmail of info@? Dat moet in de privacyverklaring.

### Nog open, als je eraan toekomt

- [ ] Hoe ziet een **eerste sessie** er van begin tot eind uit?
- [x] **Reviews**: drie binnen (17-11, via Marvin), live op `/reviews` sinds 24-11.
- [ ] **Vijf vragen** die cliënten je steeds stellen, met jouw antwoord.
- [ ] Is de **portretfoto** op de site echt jij, of is het gezicht gegenereerd?
- [ ] Een echte **foto van je praktijkruimte**, als je die wilt laten zien.

---

## 15. Feedback round — recorded 2026-10-23, designing in Figma

Comments from Rowin (designer/developer friend) and Brigitte, left in the Figma
file around 2026-10-18. Redesign work happens in Figma first
(`figma.com/design/5oO2vWR9U4N3HFSflujbnx`, team JW, where Jay has a Full seat);
code follows per approved section. Her reference images are in Jay's Downloads:
`Wat kun je verwachten_.png`, `Gouden levensboom aan de rivier.png`,
`Warme portretfoto in de tuin.png`.

### New illustration style — every image, one style
Set by her Werkwijze mock-up: watercolour wash, fine gold lines, small points of
light, sage-coloured leaves, **on green backgrounds**. The cream tree is the same
idea but too pale; green is the direction. Thirteen images, all from one prompt
and one style reference so they match:
- [x] **Werkwijze ×3 — approved in Figma 2026-10-24** (section "Werkwijze (redesign) —
      chosen", below the original). Files in `Figma/Werkwijze-redesign/`.
      - Each image **is** the whole card: 9:16, 1536×2752 (Nano Banana Pro, 2K), texture on
        top, illustration at the bottom, no shadow, no gradient added in code. In code:
        `object-fit: cover` anchored to the bottom, the card's solid `#627454` underneath as
        fallback.
      - **Card colour stays the site green `#627454`.** Tested against the mock-up's sage
        darkened to `#686954`; the green won. Nano Banana does not hit a hex (came back
        10–20% light), so the text area is colour-corrected afterwards to the exact hex,
        its texture calmed, and no patch lighter than the hex: cream text ≥ 4.56:1 everywhere.
        `scripts/finalize2.cjs` does this — rerun it on any regenerated card.
      - Card 2's last line sits just above the glow; anchor that image slightly lower if
        it feels tight in the browser.
- [x] **Watercolour paper texture, site-wide — approved 2026-10-24.**
      `Figma/Werkwijze-redesign/paper-tile.webp` (43 KB): grey only, seamless, 2048 px
      shown at 1024 css px, laid on the cream with `mix-blend-mode: multiply` at **60%**.
      Multiply only darkens, so the cream stays cream. Ceiling: above 60% the grey body
      text (`--brand-muted`, `--color-text-subtle`) drops under 4.5:1 in the darkest
      blooms, so a stronger setting needs those two darkened too. Checked for lines:
      wrap seam 0.00, no row or column stands out. Tried and rejected: three stacked
      patterns (each too faint under the contrast budget) and one large 2400 px mosaic
      (no headroom to turn it up). Cream areas only, not the green cards or footer.
- [ ] **Card lighting (code).** Jay wants the light in the Werkwijze cards emphasised —
      glow, points of light — done in code, not video. Needs precise direction from him
      before building: previous attempts at "that feeling" without exact instructions
      missed. Do not start until he describes or references it.
- [x] **Hero (the tree by the river, green version) — approved 2026-10-24.** Six frames
      in Figma (node `766:26` onwards: phone, tablet, laptop, desktop, 2× ultrawide).
      Files in `Figma/Hero-redesign/`.
      - **Two images, each overflowing on the narrower screen of its range**, so no fade
        edge ever shows. Portrait 3:4 (`hero-portrait-3x4.webp`) for phone and tablet
        portrait: cropped at the sides on a phone, exactly full width on a tablet; its
        bottom runs into the site green (`#637456` vs `#627454`), so the section can be any
        height with the text below the tree. Landscape 21:9 (`hero-landscape-21x9.webp`)
        for tablet landscape up to ultrawide: cropped at the sides on 16:9, full width on
        ultrawide. Ultrawide is not taller, so both landscape sizes share one height.
      - Gold stays as vibrant as the first version; only the round light points are gone.
      - **Text wash instead of a radial scrim** (`text-wash.webp`, transparent PNG→webp):
        a watercolour wash painted on white by Nano Banana, the paper keyed to alpha in
        code, pigment set to `#2f3a28` at max 55%. It fades out before the painted edge
        (alpha 0 at the border, no step over 13%). Desktop median contrast under the text
        3.34 → 4.78; the river glow by the button stays at 3.12. Centred on the text
        block, ~1150 px wide on desktop; shift it ~80 px left so it clears the canopy.
        **Not yet placed in the Figma frames** (MCP call limit hit 2026-10-24).
      - Not checked by eye after the image upload: tablet and both ultrawides.
      - **The only place for AI video (Wavespeed)** — decided 2026-10-24 so the rest of the
        page stays calm; ties in with the render-to-line transition below.
      - **Idea, not decided (Jay, 2026-10-26): two videos instead of code lights.** His
        reasoning: lights animated in code can't make the painted gold lines respond, so the
        light would be baked into the video. Weighed against a layered-image approach
        (code drives the timing, the images carry the light): see the reply that day.
        1. **Intro, plays once:** everything paints itself in: the watercolour
           background, the gold lines, the lighter paint at the top of the tree (that
           is not foliage; the tree has no leaves). Its last frame **is** the
           first frame of video 2.
        2. **Loop:** the lights breathe, brighter then softer, and the gold lines'
           vibrancy follows that naturally. Every so often a quick light streak runs down
           the river. Last frame = first frame exactly, with no cut and no speed-up or
           slow-down to force the match; the motion stays natural all the way through.
        - Open: more motion (wind in the grass or tree, flowing water) or keep it to
          the above? Jay is unsure.
- [ ] **Behandelingen ×7 — round 1 generated 2026-10-24, waiting for Jay's verdict.**
      Files in `Figma/Behandelingen-redesign/round1/` (overview: `beh-sheet.png`, script
      `beh-gen.cjs`: Werkwijze card 1 as style reference, the current line drawing as
      subject). Not on the site yet. Redo in round 2: Spinal Touch (too faint), BRTT
      (figure small and squashed), the snail shell (visible edge on the glow). Run
      `scripts/finalize2.cjs` on the chosen ones before they go in.
- [ ] Contact ×2 — Rowin: an illustration on the right of each of the two green
      blocks that open a form

### Built in code — 2026-10-24, now on `main`
*Checked 2026-11-24: the hero images and text wash, the Werkwijze copy, the nav blur and
`--color-cta` are all on `main`. The paper texture is still not built.*
Originally on branch `claude/proof-lotus-nav-scroll-261018`.
- **Hero** (`Hero.svelte`): the two images with art direction by aspect ratio (portrait
  below 1:1, landscape above), the text wash under the text, Brigitte's copy, image eager
  + `fetchpriority=high`. Old `hero-illustration.svg` deleted.
- **Werkwijze** (`Werkwijze.svelte`, `WerkwijzeCard.svelte`): full-card images, Figma
  copy, heading + gold rule + sub, no CTA; staircase step now 387 (2/3 of the card). Old
  card SVGs deleted.
- **Nav** (`Nav.svelte`): still hides on scroll down. On the way back up it is glass:
  `#fff` at 1% + `backdrop-filter: blur(25px)` (= Figma blur 50). Clear at the very top
  of home; cream type while the hero is under it.
- **Button** (`ButtonLink.svelte`): every link button with an arrow now has the Frame 49
  shape: 44 px pill, DM Sans 16 px, 32 px cream disc with a gold arrow inside. Hover
  inverts.
- **Button colour** (`app.css` `--color-cta: #8d6346`): the lightest tan that keeps cream
  text at AA (4.66:1). Figma's `#b68a6b` is only 2.69:1. All buttons use it.
- Checks run: svelte-check clean, touched specs pass, a11y 0 violations, visual baselines
  for home (desktop/mobile) and contact desktop updated. The full gate still has to run
  once before the push.
- Still to do: paper texture on the cream sections (approved, not built); text wash not
  placed in the Figma frames.

### Copy from Brigitte
- [x] *(Live, checked 2026-11-24.)* **Hero.** Title: "Stress, emoties en ingrijpende ervaringen kunnen je uit
      balans brengen." Lead: "Bij Trinity Breath & Healing begeleid ik je met
      ademwerk, lichaamsgerichte en energetische behandelingen om spanning los te
      laten, patronen te herkennen en weer dichter bij jezelf te komen." The title
      does not name the modality; the lead does, so it stays directly under it.
- [x] *(Live, checked 2026-11-24.)* **Werkwijze.** Heading "Wat kun je verwachten?", sub "Rustig, persoonlijk
      en op jouw tempo." Cards:
  1. Kennismaking — "We beginnen met een persoonlijk gesprek waarin we kijken
     naar jouw wensen, behoeften en wat je op dit moment bezighoudt."
  2. De behandeling — "Iedere behandeling wordt zorgvuldig afgestemd op jouw
     persoonlijke behoeften. Ik werk met lichaamsgerichte technieken, ademwerk en
     energetische ondersteuning. Waar passend zet ik ook de biotensor in als
     hulpmiddel voor bewustwording en persoonlijke verdieping. / Zo ontstaat
     ruimte voor ontspanning, het loslaten van spanning en een diepere verbinding
     met jezelf."
  3. Afronding & nazorg — "Na de behandeling nemen we alle tijd om rustig af te
     ronden. Je krijgt de ruimte om je ervaringen te delen en, wanneer dat nodig
     is, ontvang je persoonlijke adviezen voor je nazorg."
- [x] *(Superseded 2026-10-30, #35: the homepage section now reads "Mijn reis naar
      bewustwording." with the intro Jay sent.)* **Over mij.** Title "Mijn eigen reis bracht mij dichter bij mezelf". Text
      as she sent it, with four fixes to confirm with her: "inspireerde" →
      "inspireerden"; "kennen. oude" → "kennen, oude"; "meer naar mezelf te
      luisteren" → "meer naar mezelf luisteren"; full stop after the last
      sentence.

### Open questions
- [x] **Card titles.** Her message lists them as "Kennismaking & intake", "De
      behandeling", "Afronding & nazorg"; the numbered texts are the bodies.
      Used as such in Figma (section "Werkwijze (redesign)").
- [x] **Card text on sage fails WCAG AA — settled 2026-10-24.** Cream on her `#939476`
      is 2.77:1 (an earlier note here said 3.1:1, and that `#6b7056` gives 5.1:1; it
      gives 4.58:1). Resolved by keeping the site green `#627454` (4.50:1, image text
      area ≥ 4.56:1). Swatches: claude.ai/artifact/A6Z31XSqQbrTGuiP2ptapy.
- [ ] **Her mock-up promises an intake form by e-mail** ("Vooraf ontvang je per
      e-mail een intakeformulier"); her pasted text does not, and §13 is not
      built. Using the pasted text until §13 exists.
- [ ] **Is the portrait really her?** If ChatGPT retouched a real photo, fine.
      If the face is generated, it cannot go on a health site as the
      practitioner — she needs a real photo in this style.

### Sizes (Rowin)
- [x] Hero title and lead bigger — largely done; recheck with the new copy.
- [ ] The text section under the carousel: description too small.

### Later: render-to-line hero on scroll (Rowin)
The hero opens on a soft 3D-style render of the tree by the river; scrolling
plays ~150 frames in which it dissolves into the gold line drawing (an
Apple-style image sequence). Start and end frames generated, the in-between by a
video model, played on a canvas against scroll. First frame a plain `<img>` so
LCP and the crawler HTML are unaffected; frames (~3–8 MB) load after. Check the
JW library for an image-sequence effect before building. Last in the order —
after the static style is approved.

### Order
1. ~~Werkwijze in Figma (copy + three cards; sets the style)~~ — approved 2026-10-24
2. ~~Hero~~ — approved 2026-10-24, built and on `main`
3. Behandelingen images: Mahatma, Rasterenergie and Clearing & Ascensie are in the new
   style (§0a); Gold Healing, Spinal Touch and BRTT wait on Brigitte's yes (it costs money)
4. Over mij (portrait once the question above is answered)
5. Contact illustrations
6. Render-to-line transition

---

## 1. Ask the aunt — one message, thirteen questions

> **The short version lives in `.planning/notes/VAN-BRIGITTE.md`** (2026-09-22):
> everything still owed by her, grouped by what it blocks, plus the images and a
> message she can answer. This section stays as the long record — why each answer
> was needed, what she already said, and what it changed.

Every one of these renders as **red bracketed text** on a live page right now.
`npm run audit:placeholders` lists them under "Unfilled `<Todo>` markers".

- [x] KvK number — `97538159`
- [~] **Address — corrected 31-08, and it was wrong in a way worth remembering.**
      Reigersbos is her **home**; the business is registered at a **different
      building, one she owns and rents to tenants**. She sent the first under
      "Adres" and it went straight into the footer on all thirteen pages.
      Neither address should be published: the registered one sends a client to
      a stranger's door, and the other is a solo practitioner's home on a health
      site. The footer now gives the region (`BRAND.workArea`), home visits and
      remote — matching the Google Business Profile, which is a service-area
      listing with the address hidden.
- [x] **KvK vestigingsadres — supplied 31-08, on one page only.** It appears in
      the "gevestigd te" line of `/algemene-voorwaarden` and nowhere else, always
      followed by the sentence saying it is an inschrijvingsadres and not a
      bezoekadres. That sentence carries weight: it is a building she owns and
      rents out, and a client who reads the line as "where the treatments are"
      is knocking on a tenant's door. Do not move this address, repeat it, or
      drop the qualifying sentence.
      The privacyverklaring deliberately does **not** repeat it — AVG art.
      13(1)(a) asks for the controller's identity and contact details, and name,
      KvK, e-mail and telephone are contact details. One page instead of two
      halves the exposure at no legal cost.
      KvK number and btw-id also filled in while there; both legal pages are now
      free of `<Todo>` markers.
- [x] Phone number — 06 24 24 45 85
- [x] BTW-ID — `NL005276270B90`
- [x] E-mail — she uses `bgrohe72@gmail.com` and wants a business address, so `info@trinitybreathhealing.nl` has to be created and forwarded there
- [x] Price per session — **on `/tarieven` since 2026-10-31** (her WhatsApp of that day)
- [x] Cancellation window — **confirmed 24 h, 29-08.** `CANCELLATION_HOURS` was already provisionally 24, so the e-mails and the algemene voorwaarden were quoting the right number by luck. It is now hers.
- [~] Payment method — **answered 29-08, half-blocked.** Payment is **after** the
      treatment, by **factuur, Tikkie, iDEAL or cash**. Two things follow:
      - She asked what the transaction costs are before committing to Tikkie /
        iDEAL. See §12.
      - "After the treatment" has to reach the algemene voorwaarden and the
        booking confirmation, otherwise the site implies payment up front.
- [~] **Beroepsvereniging: CAT** — she has decided to join **CAT-collectief**, but has **not registered yet** (28-08). Registration matters to the site beyond a logo: CAT membership puts her under the **Wkkgz**, with **GAT** (Geschilleninstantie Alternatieve Therapeuten) as the rijks-erkende complaints body, plus a BAT beroepsaansprakelijkheidsverzekering. That is the answer to the `<Todo>` in the algemene voorwaarden asking where a client goes if they cannot resolve a complaint directly — so **that clause stays open until she is actually a member**. Roughly €189/yr ex btw via Het Coach Lokaal's student code.
- [x] **Trainings — supplied 29-08, thirteen courses with dates.** Now in
      `src/lib/constants/trainings.ts`, rendered on `/over-mij` and emitted as
      `Person.hasCredential`. Earlier worry resolved: the Het Coach Lokaal list
      was indeed the school's own catalogue, and her actual history is a
      different and much better set — an unbroken run from January 2024 to now.
      Two encodings matter and must not be flattened away:
      - **September 2026 has not happened.** Soul Alchemist module 3 is marked
        `planned`, rendered apart from the rest, and excluded from the JSON-LD.
      - **May 2025 is a repeat** of January 2024, marked `repeat`, so the list
        does not silently count it twice.
      Still open, tracked below: the institutes, and two spellings.
- [x] **Schools — answered 30-08 by photographs of the certificates.** One
      Consciousness Academy (the three Mahatma / Sorcerers / Mahakali courses),
      Het Coach Lokaal in Zoetermeer (both Spinal Touch modules), Sluis NLP
      Instituut (NLP Practitioner) and Inner Journey — Institute for Trauma
      Release and Breathwork, Hilversum (BRTT & TRB). All now render on
      `/over-mij` and emit as `recognizedBy` on each credential.
- [x] **Spellings — settled by the certificates, and one of them overruled me.**
      The document reads **GTUMMO**, so her "Gtummo" was correct and my tidy to
      "G-Tummo" was wrong; it is back. "The Sorcerers Symphony" is confirmed as
      printed, no apostrophe. Spinal Touch carries the **®**, so it is now
      "Spinal Touch® Facilitator".
- [x] **Soul Alchemist school — answered 31-08: One Consciousness Academy**
      (ocacademy.eu), the same school as the Mahatma, Sorcerers and Mahakali
      courses. That makes one school four of her five. Only the two Mahatma
      neveninitiaties have no named provider, and since they appear as seals on
      the Master certificate rather than as documents of their own, they may
      never have had one — not worth chasing.
- [x] **Soul Alchemist is a six-module traject, two done.** Module 3 runs 12–14
      September 2026, three more next year. `/over-mij` now says so rather than
      listing modules as if the traject were finished. This is a trust gain, not
      a caveat: still in training every year is a better story than stopped.
- [ ] **One date to confirm: Spinal Touch module 2.** Her list says March 2026
      and the certificate's own date was not legible in the photo — it could
      read 2025. March 2026 is what the site shows, on the grounds that the
      3-day base training was December 2025 and module 2 follows it. Worth one
      look at the paper.

**Not recorded on purpose:** the Trauma Release certificate carries her **date
of birth**. The institute prints it; it does not belong in this repository or on
a public page, and it is not in `trainings.ts`.
- [x] **Access to her Google account** — working since 02-09. Gates the Google Business Profile and, later,
      reading her calendar (§8 step 3). End state should be that Jay is a
      **Manager** on the Business Profile from his own account rather than
      signed in as her; a shared login is how you get there, not where it
      should stay. **Still to do.**

Business Profile as it stands (02-09): verified and public, service-area with
the address hidden, WhatsApp as the contact channel, hours Mon-Sat 09:00-21:00
(reachability, not appointment slots — see §8), description live, logo uploaded,
seven services listed. Outstanding there: her treatment photos, per-service
prices, and adding Jay as Manager.
- [ ] ~~**Access to her Google account**~~ (the one behind `bgrohe72@gmail.com`).
      Needed for the **Google Business Profile**, which cannot be created from
      Jay's account: Google verifies the listing against the business itself and
      moving primary ownership afterwards is a real hassle. Same login also
      covers reading her Google Calendar later (§8 step 3).
- [x] Her story — on `/over-mij` ("Mijn verhaal"), her words, WhatsApp 2026-10-30
- [x] What a first session is actually like — covered by her own steps on `/werkwijze`
      (10-11). `/over-mij` links there. Ask her only if she wants a separate account of it.
- [~] **Contraindications on `/disclaimer`** — confirmed per group 31-10. Her 10-11 answer on
      Cranio is not published as a claim; see "Stand 24-11" in §0a. No `<Todo>` on the page.
- [x] **Calendar: Google.** Confirmed 29-08. Unblocks §8 step 3 — the ICS feed
      route works with Google Calendar's secret address, which is the easier of
      the two options.
- [ ] **Heeft ze Facebook, of andere socials?** Nice to have, no longer blocking — §9 fills the row with Instagram, WhatsApp and e-mail instead.
- [x] **`trinitybreathandhealing.nl` — she has access.** Registered at **mijndomein.nl**. She sent the login over WhatsApp in plain text; **have her change that password** and do not store it anywhere in this repo.
- [ ] **Decide: keep `trinitybreathhealing.nl` as the real site?** Recommended yes. Hers is the exact business name, which is marginally better for recall, but the site, DNS, Resend, the CSP and every canonical URL already point at ours. Redirect hers rather than migrating — the gain does not cover redoing all of it.

**How she actually works**, supplied 2026-08-24 and now in `BRAND.practice`:
Saturdays at the Reigersbos praktijk, other days she travels to the client, and
several treatments can be given remotely. This is a real constraint, not colour:
`DEFAULT_SCHEDULE` still offers **Mon–Fri 10:00–16:00**. That is probably right
for a 30-minute online kennismaking and wrong for anything else — confirm before
the planner is used for treatments rather than intake calls.

⚠️ The contraindication list is the one item on the site with a safety
consequence. It was written from what is standard for this kind of breathwork,
not from her. Get her eyes on it before launch.

Also outstanding from `HANDOFF.md`: **the treatment images**, which block the
modal image animation.

---

## 2. Publish once §1 comes back

- [ ] Fill the `<Todo>` markers on `/privacyverklaring` (mailbox, bewaartermijn) and
      `/algemene-voorwaarden` (late-cancellation charge, klachtenregeling). `/disclaimer` has none left (2026-11-24).
- [ ] Fill `/over-mij` (only the beroepsvereniging is left, 2026-11-24), then delete `noindex` in its `+page.ts` and flip its `kind` to `'page'` in `routes.ts`
- [ ] Flip `scripts/grep-placeholders.sh` to exit 1 on any match (the LGL-11 launch gate)

---

## 3. Accounts and DNS — nobody else can do these

- [x] Buy the domain — **bought 2026-08-24**, under Jay's own TransIP account
- [x] **Invoice the aunt for costs fronted on her behalf** — sent (Jay, 2026-11-11). Costs from here on go on the next invoice.
- [ ] **Move the domain to her name once the site is finished.** It is already registered with her as registrant; this is the second half — moving it into her own TransIP account, which is a free internal transfer, so she owns the management too and is not dependent on Jay's login.
- [x] **Set the Vercel mail env vars** — done. `RESEND_API_KEY` (Secret), `CONTACT_FROM_EMAIL` = `Trinity Breath & Healing <contact@trinitybreathhealing.nl>`, `CONTACT_TO_EMAIL` = Jay's Gmail.
- [x] **`CONTACT_TO_EMAIL` = `info@trinitybreathhealing.nl`, done 2026-11-10** by the agent
      in Chrome. Editing asks for an e-mail code, so the variable was deleted and re-added
      (Config, Production) instead; adding needs no code. Redeploying from the dashboard also
      asks for a code, so the new value goes live with the next push to `main`.
      info@ is linked to her Gmail app over IMAP/SMTP, so no forwarding is needed.
      Why it matters: if it is empty, the code falls back to `BRAND.email`. Resend then reports
      "sent" but the request disappears.
- [x] **Done 2026-11-11 (Jay, as Sensitive).** `MEET_URL` = `https://meet.google.com/kym-dfsy-ccd` (Gitte stuurde hem op 10-11, 21:57). Op dezelfde pagina: **Add Environment Variable**, Key `MEET_URL`, Value de link, alleen **Production**, **Save**. Daarna redeployt en test de agent.
- [x] **Fixed Meet room (decided 2026-11-07, option 1), live 2026-11-11:** Brigitte makes one "vergadering voor later" in her own Google account so she is host; set it as `MEET_URL` in Vercel. It goes into both confirmation mails and both .ics files. Per-booking rooms via the Calendar API (her OAuth) can replace it later.
- [x] Verify the Resend sending domain — DKIM, SPF and MX in TransIP, region `eu-west-1` (Ireland), which is what the privacy statement promises
- [x] Resend verwerkersovereenkomst: **nothing to sign** (checked 2026-11-07). Their DPA binds on accepting the Terms of Service.
- [x] **Done 30-08.** Google Search Console: `trinitybreathhealing.nl` added as a **Domain** property, verified by DNS TXT in TransIP, and `https://trinitybreathhealing.nl/sitemap.xml` submitted. One snag worth remembering: TransIP refuses a second TXT on `@` at a different TTL, so the Google record had to match the existing SPF record's 1-hour TTL. GSC also rejected the bare `sitemap.xml` and took the absolute URL. At the time only five URLs were in the sitemap; it is 16 since 2026-09-09, so the sitemap wants resubmitting in GSC. See `Insights/manual-steps.md` §2.
- [x] ~~Create the Plausible account~~ **Dropped 2026-11-11** (Jay): no analytics without Brigitte's explicit go-ahead. Search Console is the only metric. Plausible is out of `/privacyverklaring` and out of the CSP in `svelte.config.js`; `Analytics.svelte` stays dormant because `PUBLIC_PLAUSIBLE_DOMAIN` is unset. If analytics come back, the privacy statement must name the tool again.
- [x] Supabase booking store — project created, migration run, `DATABASE_URL` (transaction pooler, IPv4) and `BOOKING_TOKEN_SECRET` set in Vercel
- [x] Supabase verwerkersovereenkomst: **nothing to sign** (2026-11-07), it binds via the Terms. Supabase is in the processor table in `/privacyverklaring` (since `ab87460`; checked 2026-11-11, the "still to do" here was stale). Same day: the leftover "De website verbeteren — bezoekstatistieken" row came out of the grondslag table, since the site keeps no statistics.
- [x] **DONE 02-09.** Google Business Profile — **must be created from her Google account**, not Jay's: verification goes to the business and transferring ownership afterwards is a genuine hassle. Set it up as a **service-area business** (Amsterdam and surroundings) rather than a storefront. She rents the Reigersbos room one day a week; listing a part-time rented room as a normal storefront is how listings get suspended. Address hidden, or shown with Saturday-only hours.
- [ ] Regenerate the visual-regression baselines on Windows (`npm run test:visual -- --update-snapshots`) — the spec skips on Linux, so CI cannot
- [ ] Check LCP in Search Console a few weeks after launch
- [x] PR #13 (`docs/consolidate`) and PR #14 — both turned out to be merged long ago; leftover branches deleted 2026-11-11

---

## 4. Pages I can build next

- [x] **`/behandelingen`, `/diensten`, `/werkwijze`, `/contact` — built 2026-09-09.**
      `/behandelingen` is organised by complaint rather than by modality
      (`src/lib/content/klachten.ts`), so it and `/diensten` answer different
      questions instead of being two orderings of one list.
- [x] **Service page template — built 2026-09-09**, one `ServicePage.svelte` for all
      seven, copy taken from `BRAND.services` rather than written fresh.
- [x] `/reviews` — live 2026-11-24 with three reviews. No Review/AggregateRating JSON-LD: there are no ratings, and self-hosted reviews of the business are not shown as rich results.
- [ ] `/artikelen` — only worth it once there is something to put in it (`/blog` dropped 2026-09-18: one home for written pieces, not two)
- [x] Resubmit the sitemap in Search Console. Done 2026-11-07 (Google had read 15 pages that day).

---

## 5. Open design decisions

- [x] *(Resolved by `--color-cta: #8d6346`, 4.66:1 with cream text, see §15. Not re-measured
      on `/` since; CI's pa11y job passes.)* **Sitewide colour contrast.** pa11y reports contrast errors on `/`. `--brand-muted` and `--brand-border` were already darkened to pass AA, but the tan CTA pills (nav "Maak een afspraak", the form's "Verstuur email") still fail at roughly 2.1–2.7:1. Fixing them changes the brand look, so it is the owner's call.
- [ ] Homepage redesign — §6.
- [ ] Modal layout and carousel speed — §7.
- [ ] Availability sources — §8.

---

## 6. Homepage redesign brief — recorded 2026-08-21, not started

From another chat. **Do not touch the code until a layout is approved.**

Section order: Hero, Werkwijze, OverMij, Behandelingen, Contact, Faq.

**Problem 1 — two sections compete to be the hero.** Behandelingen runs a
draggable carousel, spring physics, scroll triggers and transitions at once;
Hero has its own observer, scroll, tween and animate work. Everything after them
is comparatively calm, so the eye is fought over twice near the top and then
abandoned. Rule: one loud element per page — loud meaning it fills the view,
moves on its own, carries saturated colour, or demands interaction. Hero keeps
it. Behandelingen gets turned down: keep the carousel, drop the competing
motion, let it be a quiet legible set of treatments.

**Problem 2 — no section rhythm.** Section padding is `--space-5` in one place,
`--space-12` in another, `--space-16` in a third, and the scale stops at 4rem.
The gap between sections is often the same as the gap inside them. Fix: add
`--space-20` (5rem) and `--space-24` (6rem), give every section the same
`padding-block` at that larger scale, and let sections breathe at roughly 3–4×
the rhythm of the elements inside them.

**Problem 3 — motion is per-section instead of systemic.** Define one motion
scale in the token file and have every section use it: 140–160ms for hover and
small state, 180–220ms for enter and exit, 220–260ms
`cubic-bezier(.2,.8,.2,1)` for anything that moves position. Honour
`prefers-reduced-motion` throughout.

**Deliverable:** an artifact showing the redesigned homepage — full section flow
at desktop and mobile width, new spacing rhythm, visibly calmer Behandelingen.

**Constraint:** do not change the palette, the fonts, or the copy. This is a
composition and rhythm problem, not a brand problem.

### Corrections to the brief — check these before acting on it

The diagnosis is sound; three of its specifics are not, and two would send the
work in the wrong direction.

1. **There is no gsap in this project.** It is not a dependency and it is not
   imported anywhere. The only two hits in the repo are comments naming a
   research document. The carousel is hand-rolled physics in
   `Behandelingen.svelte`. Any plan that starts with "remove gsap" has nothing
   to remove.
2. **Behandelingen is 2552 lines, not 1604** — worse than the brief thinks, and
   the largest file in the repo by a factor of four. Hero at 593, OverMij at 532,
   Faq at 337 and Contact at 359 are accurate.
3. **The motion scale already exists.** `--motion-fast` (150ms), `--motion-base`
   (250ms), `--motion-slow` (400ms), `--motion-hover` (180ms), `--ease-out`,
   `--ease-in-out` and `--ease-hover` are all defined in `src/app.css`. The
   problem is adoption, not absence — sections invented their own values next to
   tokens that were already there. That makes Problem 3 a much smaller job than
   it reads: audit and replace, do not design a new scale.

Verified against the spacing claim, which holds: sections do use `--space-16`,
`--space-12` and asymmetric values interchangeably, and the scale does stop at
4rem.


---

## 7. Service modal layout — agreed 2026-08-24, not started

The desktop grid is `1fr auto 1fr` with the image capped at `max-width: 12rem`,
and the modal itself is `92vw × 92vh`. So on a 2560px screen the panel is about
2350×1200 holding 17px type and a 192px image, pinned to the top edge — a thin
stretched band with the height unused. The modal is already full-page; making it
more full-page cannot help. The contents are what do not scale.

Agreed changes:

- Text columns flex, but only within a narrow band — real changes happen at
  breakpoints, not continuously between them.
- The **image column becomes the flexible one**; the `12rem` cap goes.
- Left block hugs the left edge, text left-aligned.
- Right block hugs the **right** edge with its text still **left**-aligned —
  a left-aligned block positioned right, not right-aligned text.
- The image hits a ceiling on wide screens rather than growing forever.
- **Cap the content width inside the full-screen modal** (~1100–1300px, centred).
  This is what stops the horizontal stretch. It leaves dark space either side on
  ultrawide, which is breathing room rather than waste.
- **Raise the type-scale ceiling.** The `clamp()`s in `app.css` top out around a
  1440px viewport, so everything above that is frozen at its maximum — this is
  the "font way too small on big screens" complaint, and fixing it lifts the
  whole site, not just the modal.
- Distribute vertically instead of `align-items: start`.

**Open question:** three columns capped, or two columns (image left at half
width, all text right) at the widest sizes? The two-column version is squarer
and uses height naturally, with no empty flanks. Mock both at 2560px before
deciding.

**Also:** carousel motion down to **×0.5, possibly ×0.25**. Same thread as
"turn Behandelingen down" in §6.

---

## 8. Availability — how slots get blocked

Decided: **the combination**, built in this order, with one rule — her calendar
is a **read-only input**. The site reads busy times from it and never writes
back except approved appointments. Two sources, one direction each; anything
else is a sync loop.

1. [x] **Bookings block slots.** Live.
2. [ ] **Manual slot toggles on the site.** She closes a slot for reasons that
   are not appointments — tired, admin, a buffer between sessions, a week off.
   Needs nothing from her, so it can be built any time.
3. [ ] **Read her calendar. Unblocked 29-08 — she uses Google.**
   Google Calendar API `freeBusy` rather than a secret iCal link: the iCal feed
   is cached for hours, and a slot still bookable hours after she blocked it
   causes exactly the rejection this is meant to avoid. `freeBusy` returns busy
   windows only — never event titles or details. If she is on Apple Calendar,
   iCal is the only route and its lag is much smaller.

**Not yet asked:** which calendar she actually uses. That decides step 3.

Also still open on the booking flow itself:

- [x] The visitor now gets an immediate "aanvraag ontvangen" e-mail, which says
  in as many words that it is not a confirmation and that they hear back within
  48 hours. Without it the silence between requesting and hearing back reads as
  a broken form, and people re-submit.
- [ ] A dashboard for her, when volume justifies it. Login can be the same
  signed-link trick as the approval e-mail — she clicks a link in her inbox, no
  password ever, which is better for a non-technical person than a password
  anyway.


---

## 9. Social icons — one profile is not a set

Instagram is the only real profile she has. The footer and the hero used to show
three icons, but two of them linked to `x.com/trinitybnh` and
`facebook.com/trinitybnh` — accounts that do not exist. `BRAND.socials` had
recorded both as `null` the whole time; the markup simply did not read it. Those
two are now removed, which is correct, and leaves a single icon sitting where a
row used to be.

**Confirmed by her, 28-08.** She asked for exactly this without prompting: *"Soms
klik ik op een mobielnr en dan kom ik meteen in WhatsApp van dat bedrijf."* So the
WhatsApp icon is not a designer's idea of a nice extra, it is the channel she
expects people to use.

**Decided 2026-08-24: Instagram, WhatsApp, e-mail.** Three icons again, and the
row reads as a set rather than an orphan — but the point is that all three are
real. WhatsApp is `wa.me/31624244585` and the mail icon is `info@`, both of which
exist, so nothing here is a link to a profile that is not there. It also reframes
the row: not "follow us on social media" but "here is how to reach her", which
suits a practice better than a brand.

Nothing needed from her, and it answers the question in §1 — a Facebook page
would be a bonus rather than a dependency.

- [x] `SocialIcon.svelte` gained `whatsapp` and `mail` glyphs in the same 40×40
      ringed style, plus a `newTab` prop — `mailto:` hands off to the mail client,
      so opening a blank tab first would leave the visitor staring at an empty
      window.
- [x] The row is built once, in `src/lib/constants/socials.ts`, and read by both
      hero and footer. Building it twice by hand is how they both came to link
      two accounts that never existed. WhatsApp and mail are skipped
      automatically if `BRAND.phone` / `BRAND.email` ever go back to `TODO_`.
- [x] Footer: renders the three.
- [x] Hero: renders the three. **Confirmed 28-08** — he asked for them at the top
      of the page. Note this is still the desktop-only row: `.hero__social` is
      `display: none` below 768px per the Figma frames, so on a phone the icons
      appear in the footer only. If they should show on mobile too, that is a
      §6 redesign decision, not a bug.
Labels deliberately avoid the word "bericht" — the contact form's message
textarea is labelled `Bericht`, accessible names match by substring, and
      "Stuur een WhatsApp-bericht naar …" collided with it in five tests. Keep
social labels short and free of form-field names.

Do not re-add Facebook or X unless the account actually exists. A link to a dead
profile is worse than no link, and it was already shipping once.


---

## 11. Contra-indicaties: één lijst of één per behandeling?

**Decided and built 2026-11-01:** one list per treatment group, in
`src/lib/content/contra-indicaties.ts`, shown on `/disclaimer` and on each service
page. Sources: form 31-10 (TRB), WhatsApp 31-10 19:51 (energetic), her Spinal Touch
intake form p. 7. Her medication names stay off the site and belong in the intake
(§13); nasal spray is on the site as something to discuss, not to stop, because
`/disclaimer` says never to stop medication.

- [ ] **Cranio & Fascia Unwinding and BRTT Body: ask her for their contra-indications.**
      Until then `/disclaimer` says these are discussed at the kennismaking, and
      their service pages show no section.
- [ ] Ask her: the Spinal Touch list is headed "werk je ook in de aura". Does it
      apply to every session? The site currently shows it for all of them.

Before that, `/disclaimer` carried one shared list of situations to discuss first,
applying to all seven treatments at once.

Her message of 29-08 says that is not how she works: *"Als mensen een bepaalde
aandoening hebben dan wil ik ze eigenlijk niet behandelen maar ik heb wel een
behandeling wat ik misschien wel weer bij ze zou kunnen doen."* A condition rules
out one modality and still allows another — breathwork and an energetic treatment
are not the same risk.

That is a content-structure question, not a wording one:

- [x] Decide: keep the global list and add a per-service line, or move
      contra-indications onto each service in `BRAND.services` and let
      `/disclaimer` summarise.
- [ ] A per-service list could also feed the Service JSON-LD. The service pages
      carry it already; the JSON-LD does not yet.
- [x] Blocked on her definitive answer (promised 30-08) — answered 31-10.

---

## 14. Planner opens on the first bookable month (fixed 30-08)

Found by a test that started failing when the hours moved to weekday evenings,
and it was a real dead end rather than a stale assertion.

The calendar opened on the current month and disabled its back arrow there. With
the old six-hour daytime window something was always bookable within a day or
two, so the two were never different. A two-hour evening window plus a 24-hour
lead time makes them differ: late on the last weekday evening of a month, every
remaining slot is inside the lead time and the current month has nothing left.
The visitor got an empty grid, a disabled back arrow, and no sign that the answer
was one click forward.

`firstBookableDate()` now walks forward to the first date the schedule actually
offers, and the planner opens on that month and stops its back arrow there. Four
unit tests cover it, including the month-boundary and weekend cases.

Worth remembering as a shape: **narrowing the opening hours narrows every margin
that depended on them.** If the window is ever cut further — one evening a week,
say — check the lead time against it again.

---

## 12. Payment — what Tikkie and iDEAL actually cost her

Answered 29-08: payment is **after** the treatment, by **factuur, Tikkie, iDEAL
or cash**. She asked what the transaction costs are before committing.

Two site-facing consequences, neither of which needs her:

- [ ] "Betaling na de behandeling" belongs in the algemene voorwaarden and in
      the booking confirmation. Right now neither says when payment is due, and
      a booking flow that never mentions it reads as "pay up front".
- [ ] The FAQ has no payment question. It is one of the three things anyone
      checks before a first appointment, alongside price and cancellation.

And one that does:

- [ ] **Get her the fee numbers before she picks.** Rough shape, to verify
      against each provider's current tariff page rather than quoted from
      memory: an invoice paid by bank transfer costs nothing; Tikkie's
      *consumer* version is free but is not licensed for business use, so a
      practice needs Tikkie Zakelijk, which charges per paid request; a real
      iDEAL integration goes through a PSP (Mollie, Buckaroo) at a fixed fee
      per transaction with no monthly minimum. For a solo practice at her
      volume, invoice + bank transfer is almost certainly the cheapest and
      Tikkie Zakelijk is the convenience premium.
- [ ] A PSP means a **verwerkersovereenkomst**, same as Resend and Supabase.

Note: nothing here implies taking payment *on the site*. She takes it after the
session; the site only has to say so.

---

## 13. Intake questionnaire with the confirmation e-mail

New requirement, 29-08: *"Graag na bevestiging afspraak in agenda vragenlijst
meesturen in de bevestigingsmail van de afspraak met de termijn erbij — reactie
formulier terug moet zijn 24u voor de afspraak."*

So: when she approves a booking, the confirmation that goes to the visitor
should carry an intake questionnaire and state that it must come back **24 hours
before** the appointment.

The plumbing is already there — `sendBookingApproved` builds the confirmation
and attaches the `.ics`, and `CANCELLATION_HOURS` is the same 24. What is
missing is the questionnaire itself and a decision about its form:

- [ ] **Blocked on her: the questions.** This is an intake form for a health
      practice; the questions are hers, not mine to invent.
- [ ] **Decide the form.** A PDF attached to the confirmation is the least work
      and gives her a returned file. A page on the site (`/intake/[token]`,
      reusing the booking token) is better for her — answers arrive typed and
      she cannot lose the attachment — but the answers are **Art. 9 health
      data**, and the whole booking design so far has deliberately kept health
      data out of the database. A form that stores answers reverses that. If we
      build it, answers should e-mail straight to her and never be written down.
- [ ] Whichever form: the 24-hour deadline goes in the e-mail body, computed
      from the appointment rather than typed as a literal.

Related: her contraindication doubt in §11 is the same conversation. If the
questionnaire asks about conditions per treatment, it partly answers the
question of where the per-treatment list should live.

---

## 10. Wkkgz and CAT — what changes on the site once she registers

Not just a badge. Joining CAT puts her under the Wkkgz, which obliges every care
provider to handle complaints through a recognised body — for CAT members that is
**GAT**. Three things follow:

- [ ] **Algemene voorwaarden, artikel 10.** The `<Todo>` there asks where a client
      goes when a complaint cannot be resolved directly. That becomes GAT, with a
      link to `gatgeschillen.nl`. It stays a `<Todo>` until she is a member —
      naming a complaints body she has not joined would be worse than the gap.
- [ ] **`/over-mij`.** CAT membership and the GAT scheme are exactly the kind of
      thing that answers "why should I trust this person" for a visitor deciding
      between practitioners. Worth stating plainly rather than as a logo.
- [ ] **Privacyverklaring.** Check whether CAT's beroepscode sets a retention
      period for client records — that is the open `<Todo>` about bewaartermijn,
      and her beroepsvereniging is usually what decides it.
