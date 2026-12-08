# Rok Kužner

Minimal bilingual personal portfolio at https://rok-kuzner.com.

Plain HTML, CSS and JavaScript. No build dependencies. The EN / SL selector translates the page and remembers a visitor's choice locally. First-time visitors see Slovenian if their preferred browser language is Slovenian, otherwise English.

## Content

- 2025 ACM RTK, Mladi RTK Group II: first place, gold recognition, 400/400 points. https://rtk.ijs.si/2025/rezultati.html
- 2026 national AI championship: supplied by Rok; public verification link pending.
- Časoris young journalist since 2023; Faca leta host in 2024, 2025 and 2026. https://casoris.si/author/rok/
- Lead role as himself in Dramski²'s Predstava v okvirju, awarded national gold in 2025. This is a gold recognition, not a verified first-place ranking.

Edit English content in index.html and its Slovenian translations in static/js/script.js.

## Preview and deployment

Run `python3 -m http.server 8000` from the repository and open http://localhost:8000.

GitHub Pages must use GitHub Actions as its source. The workflow publishes only the page, stylesheet, script, favicon and CNAME. Configure rok-kuzner.com in Pages settings and point its DNS to GitHub Pages; enable HTTPS when the certificate is ready.
