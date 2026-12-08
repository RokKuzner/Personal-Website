(() => {
  'use strict';
  const root = document.getElementById('rok-portfolio');
  const translations = [
    ['.location', 'Rok Kužner · Slovenija'],
    ['.eyebrow', 'Tehnologija · Besede · Oder'],
    ['h1', 'Živjo, sem Rok.'],
    ['.intro p:last-child', 'Sem dijak, ki raziskuje <strong>umetno inteligenco in programiranje</strong>, pripoveduje zgodbe skozi novinarstvo in se izraža na odru.'],
    ['#rok-recognition', 'Dosežki'],
    ['#rok-beyond', 'Besede in oder'],
    ['.entry:nth-child(1) h3', 'Državni prvak v umetni inteligenci', 0],
    ['.entry:nth-child(1) p', 'Državno prvenstvo v umetni inteligenci v Sloveniji. Leta 2027 bom Slovenijo zastopal na IOIA v Vietnamu.', 0],
    ['.pending', 'Povezavo do uradnih rezultatov dodam, ko bodo objavljeni.'],
    ['.entry:nth-child(2) h3', 'Prvo mesto v tekmovalnem programiranju', 0],
    ['.entry:nth-child(2) p', 'ACM RTK · Mladi RTK, druga skupina<br>Zlato priznanje · 400 / 400 točk', 0],
    ['.entry:nth-child(2) .source', 'Uradni rezultati ↗', 0],
    ['.entry:nth-child(1) h3', 'Mladi novinar in voditelj prireditev', 1],
    ['.entry:nth-child(1) p', 'Za Časoris pišem od leta 2023. V letih 2024, 2025 in 2026 sem vodil podelitev priznanj Faca leta.', 1],
    ['.entry:nth-child(1) time', '2023–danes', 1],
    ['.entry:nth-child(1) .source', 'Moji članki ↗', 0],
    ['.entry:nth-child(2) h3', 'Zlato priznanje z gledališko skupino Dramski²', 1],
    ['.entry:nth-child(2) p', 'V <em>Predstavi v okvirju</em> sem v eni od glavnih vlog igral samega sebe. Naša predstava je prejela zlato priznanje na Srečanju otroških gledaliških skupin Slovenije.', 1],
    ['.entry:nth-child(2) .source', 'O predstavi ↗', 1],
    ['.links a:first-child', 'Piši mi ↗'],
    ['.footer-note', 'Nekaj o meni.']
  ].map(([selector, sl, index = 0]) => {
    const node = root.querySelectorAll(selector)[index];
    if (!node) throw new Error(`Missing translation target: ${selector} ${index}`);
    return { node, en: node.innerHTML, sl };
  });
  const buttons = root.querySelectorAll('[data-language]');
  const skipLink = document.querySelector('.skip-link');
  function setLanguage(language, remember = false) {
    const lang = language === 'sl' ? 'sl' : 'en';
    document.documentElement.lang = lang;
    translations.forEach(item => { item.node.innerHTML = item[lang]; });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === lang)));
    skipLink.textContent = lang === 'sl' ? 'Preskoči na vsebino' : 'Skip to content';
    document.querySelector('meta[name="description"]').content = lang === 'sl'
      ? 'Rok Kužner — programiranje, umetna inteligenca, novinarstvo in gledališče.'
      : 'Rok Kužner — programming, AI, journalism and theatre.';
    if (remember) { try { localStorage.setItem('rok-language', lang); } catch {} }
  }
  let saved;
  try { saved = localStorage.getItem('rok-language'); } catch {}
  const browserLanguage = (navigator.languages || [navigator.language]).find(Boolean) || 'en';
  setLanguage(saved === 'en' || saved === 'sl' ? saved : browserLanguage.toLowerCase().startsWith('sl') ? 'sl' : 'en');
  buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language, true)));
})();
