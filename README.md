# CFO & CEO Capabel – verticals-website

Statische website (GitHub Pages) in de huisstijl van cfocapabel.nl, met de vijf verticals.

- `index.html` – homepage (inhoud cfocapabel.nl + verticals)
- `private-equity.html`, `herstructurering.html`, `familiebedrijven.html`, `tech-life-sciences.html`, `zorg-maatschappij.html` – pagina per vertical
- `assets/site.js` – alle teksten en data (verticals, diensten, klantcases, team); hier pas je inhoud aan
- `assets/style.css` – huisstijl (Poppins, #D61313)
- Kleurcodering: CFO = rood (#D61313), CEO = blauw (#0055AF). Geef een CEO-element de class `is-ceo`, of een hele CEO-pagina `<body class="theme-ceo">`
- Na een wijziging in `site.js` of `style.css`: verhoog `?v=` in alle HTML-bestanden, anders tonen browsers de oude versie uit hun cache

Geen build-step: bestanden aanpassen en pushen naar `main`.

## Contentpagina's
Alle pagina's van cfocapabel.nl (diensten, klantcases, whitepapers, blog, kennisbank, team/CV's, contact) staan lokaal in mappen die de oorspronkelijke URL volgen, bijv. `dienst/interim-cfo/index.html`. Ze delen header, footer, deelknoppen (LinkedIn, WhatsApp, mail) en CTA via `assets/site.js`. Beelden staan in `assets/img/` (webp, max. 1400 px), pdf's in `assets/files/`. Whitepaper-pdf's staan in `assets/whitepapers/<slug>.pdf` (overgenomen van cfocapabel.nl) en zijn direct te downloaden.

CEO-content van ceocapabel.nl staat in `ceo/` (interim, parttime en fractional CEO, businesscoaching, executive search), `dienst/scaling-up/`, `klantcase/ceo-*` en de CEO-blogs in de root. Raad-van-advies-pagina's zijn bewust niet overgenomen. Diensten worden gecombineerd aangeboden als CFO & CEO (lijst `DIENSTEN` in `assets/site.js`).

## Testversie, vindbaarheid en marketing
- Alle pagina's hebben `noindex, nofollow`; `robots.txt` en `sitemap.xml` gebruiken de github.io-adressen. Bij livegang op een eigen domein: noindex-tags verwijderen, adressen in sitemap, robots.txt en `og:url`/`og:image` aanpassen.
- Deelafbeeldingen: `assets/og-algemeen.jpg`, `og-cfo.jpg`, `og-ceo.jpg` (1200 × 630).
- `404.html` gebruikt absolute paden met `/cfo-ceo-capabel/`; pas die aan bij een eigen domein.
- `marketing/` maakt teksten en beelden (LinkedIn, WhatsApp, e-mail) voor bedrijf, sector of partner, en voor CFO, CEO of beide. Alles wordt in de browser gemaakt; er wordt niets opgeslagen of verstuurd.
