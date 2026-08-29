/* =========================================================================
   Parti condivise del sito come Web Components.
   Si definiscono una volta e si aggiornano ovunque. I link sono scritti in
   forma relativa uguale per ogni pagina, cosi funzionano sia da index.html
   sia dalle pagine di servizio (privacy.html).

   DATI AZIENDALI: si cambiano SOLO qui sotto, in TRAMARIN.
   ========================================================================= */

window.TRAMARIN = {
  nome: 'Tramarin',
  formaGiuridica: 'S.r.l.',
  telUfficio: '+39 031 4476746',
  telUfficioRaw: '+390314476746',
  telMobile: '+39 320 296 9461',
  telMobileRaw: '+393202969461',
  whatsappRaw: '393202969461',
  email: 'info.tramarin@gmail.com',
  pec: 'info.tramarin@pec.it',
  piva: '03872580133',
  vatUe: 'IT03872580133',
  sedeLegale: 'Via Alcide De Gasperi 22, 23861 Cesana Brianza (LC)',
  sedeOperativa: 'Corso XXV Aprile 74, 22036 Erba (CO)'
};

const NAV = [
  { href: 'index.html#azienda',   label: 'Azienda' },
  { href: 'index.html#servizi',   label: 'Servizi' },
  { href: 'index.html#portfolio', label: 'Portfolio' },
  { href: 'index.html#contatti',  label: 'Contatti' }
];

const ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"/></svg>';
const ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z"/></svg>';

/* ---------- Header ---------- */
class SiteHeader extends HTMLElement {
  connectedCallback() {
    const links = NAV.map(n => `<a href="${n.href}">${n.label}</a>`).join('');
    this.innerHTML = `
      <header class="site-header" id="siteHeader">
        <a class="brand" href="index.html#top" aria-label="Tramarin S.r.l. - torna in cima">
          <span class="brand__name">Tramarin</span>
          <span class="brand__suffix">S.r.l.</span>
        </a>
        <nav class="nav" aria-label="Navigazione principale">${links}</nav>
        <div class="header__tools">
          <button class="icon-btn" id="themeToggle" type="button" aria-label="Cambia tema chiaro/scuro">${ICON_SUN}</button>
          <a class="btn header-cta" href="index.html#contatti"><span>Richiedi un confronto</span></a>
          <button class="burger" id="burger" type="button" aria-label="Apri il menu" aria-expanded="false" aria-controls="mobileMenu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
      <nav class="mobile-menu" id="mobileMenu" aria-label="Navigazione mobile">
        ${links}
        <a href="index.html#contatti">Richiedi un confronto</a>
      </nav>`;
  }
}

/* ---------- Footer ---------- */
class SiteFooter extends HTMLElement {
  connectedCallback() {
    const T = window.TRAMARIN;
    this.innerHTML = `
      <footer class="site-footer">
        <div class="wrap">
          <div class="footer-grid">
            <div>
              <a class="brand" href="index.html#top">
                <span class="brand__name">Tramarin</span>
                <span class="brand__suffix">S.r.l.</span>
              </a>
              <p style="margin-top:18px;max-width:38ch">Costruzioni e ristrutturazioni su misura per residenziale, industriale e condominiale: esperienza, qualit&agrave; esecutiva e attenzione al valore dell&rsquo;immobile.</p>
            </div>
            <div>
              <h4>Sedi</h4>
              <ul>
                <li><strong style="color:var(--fg)">Sede legale</strong><br>${T.sedeLegale}</li>
                <li style="margin-top:6px"><strong style="color:var(--fg)">Sede operativa</strong><br>${T.sedeOperativa}</li>
              </ul>
            </div>
            <div>
              <h4>Contatti</h4>
              <ul>
                <li><a href="tel:${T.telUfficioRaw}">${T.telUfficio}</a></li>
                <li><a href="tel:${T.telMobileRaw}">${T.telMobile}</a></li>
                <li><a href="mailto:${T.email}">${T.email}</a></li>
                <li>PEC: <a href="mailto:${T.pec}">${T.pec}</a></li>
              </ul>
            </div>
            <div>
              <h4>Naviga</h4>
              <ul>
                ${NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
                <li><a href="privacy.html">Privacy policy</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; <span data-year></span> ${T.nome} ${T.formaGiuridica} &ndash; Tutti i diritti riservati.</span>
            <span>P.IVA / C.F. ${T.piva} &nbsp;&middot;&nbsp; VAT UE ${T.vatUe}</span>
          </div>
        </div>
      </footer>
      <a class="wa" href="https://wa.me/${T.whatsappRaw}" target="_blank" rel="noopener" aria-label="Scrivici su WhatsApp">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2m0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 8.24 8.24c0 4.54-3.7 8.23-8.24 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81s-.39-.12-.56.12-.64.81-.79.98-.29.19-.54.06a6.7 6.7 0 0 1-1.99-1.23 7.5 7.5 0 0 1-1.38-1.71c-.14-.25-.01-.38.11-.5s.25-.29.37-.43.17-.25.25-.41a.45.45 0 0 0-.02-.43c-.06-.12-.56-1.34-.76-1.84s-.4-.42-.56-.43h-.47a.9.9 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.05c0 1.21.88 2.38 1 2.54s1.73 2.65 4.2 3.71c.59.25 1.04.4 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.67-1.18s.21-1.08.15-1.18-.22-.19-.47-.31"/></svg>
      </a>`;
  }
}

customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);
