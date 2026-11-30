(function () {
  'use strict';
  const root = document.getElementById('root');
  if (!root || window.__ipblCitationInitialized) return;
  window.__ipblCitationInitialized = true;
  const url = 'https://polskabibliografialiteracka.github.io/iPBL-app/';
  const version = window.IPBL_CONFIG.version;
  const citations = [
    ['PL', 'Wachek, B., Perliński, D. (2026). iPBL – aplikacja do analizy polskiego internetu literackiego (wersja ' + version + ') [oprogramowanie]. Instytut Badań Literackich PAN. ' + url],
    ['EN', 'Wachek, B., Perliński, D. (2026). iPBL – an application for analysing the Polish literary internet (version ' + version + ') [Computer software]. Institute of Literary Research, Polish Academy of Sciences. ' + url]
  ];
  function mount() {
    const section = root.querySelector('.about--app .about-copy');
    if (!section || section.querySelector('[data-ipbl-citation]')) return;
    const block = document.createElement('div');
    block.className = 'ipbl-citation';
    block.setAttribute('data-ipbl-citation', '');
    const heading = document.createElement('h3');
    heading.textContent = 'Jak cytować aplikację? / How to cite';
    block.appendChild(heading);
    citations.forEach(([lang, citation]) => {
      const row = document.createElement('div');
      row.className = 'ipbl-citation-entry';
      const text = document.createElement('p');
      text.lang = lang.toLowerCase();
      text.textContent = citation;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ipbl-citation-copy';
      button.textContent = 'Kopiuj cytowanie (' + lang + ')';
      const status = document.createElement('span');
      status.className = 'ipbl-citation-status';
      status.setAttribute('role', 'status');
      button.addEventListener('click', async () => {
        try {
          if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
          await navigator.clipboard.writeText(citation);
          status.textContent = 'Skopiowano.';
        } catch (_) {
          const selection = window.getSelection();
          const range = document.createRange();
          range.selectNodeContents(text);
          selection.removeAllRanges();
          selection.addRange(range);
          status.textContent = 'Zaznaczono cytowanie. Skopiuj ręcznie (Ctrl+C / Cmd+C).';
        }
      });
      row.append(text, button, status);
      block.appendChild(row);
    });
    const link = document.createElement('a');
    link.href = 'https://github.com/polskabibliografialiteracka/iPBL-app/blob/master/CITATION.cff';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Metadane cytowania (CITATION.cff)';
    block.appendChild(link);
    section.appendChild(block);
  }
  new MutationObserver(mount).observe(root, {childList: true, subtree: true});
  mount();
})();
