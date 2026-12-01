# Wichtelfinder

Statische Webseite (HTML/CSS/JS, kein Server nötig).

## Vor dem Hochladen
1. `data.js` → `tag`: Amazon-Tracking-ID (Format `name-21`, kein Link).
2. `data.js` → `siteUrl`: deine Domain, z. B. `https://www.wichtelwunder.de`.
3. `node build.js` ausführen (erzeugt SEO-Seiten, sitemap.xml, robots.txt, llms.txt).
4. Impressum/Datenschutz in `app.js` (Funktion `legal`) ausfüllen.
5. Ganzen Ordner hochladen (Netlify, Cloudflare Pages, GitHub Pages) – muss im Domain-Root liegen.

## Nach dem Hochladen
- Google Search Console: Domain bestätigen, `sitemap.xml` einreichen.
- Bing Webmaster Tools: dasselbe (wichtig für ChatGPT-Suche & Copilot).

Produkte ergänzen: in `data.js` eine `p(...)`-Zeile hinzufügen, dann `node build.js`.
