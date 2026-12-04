/* Gemeinsamer Header und Footer für alle Seiten von Tiamats Voice.
   Änderungen hier gelten automatisch auf jeder Seite. */
(function () {
  // Dateinamen an einer Stelle pflegen
  const BILDMARKE = 'Tiamats_Voice_Bildmarke.svg';  // stehendes Bild
  const BEWEGUNG  = 'Tiamats_Voice_Bewegungsmarke.svg';          // Animation
  const KLANG     = 'Tiamats_Voice_Klangmarke.wav';  // Klang

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      // <site-header cart> zeigt zusätzlich den Warenkorb-Zähler (nur Startseite)
      const badge = this.hasAttribute('cart')
        ? '<span class="cartbadge" id="badge">0<span class="vh"> Artikel</span></span>'
        : '';
      this.innerHTML = `
<a class="skip" href="#main">Zum Hauptinhalt springen</a>
<header class="site">
 <div class="wrap">
  <a class="logo" href="index.html" aria-label="Tiamats Voice – Startseite">
   <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><circle cx="16" cy="16" r="15" fill="none" stroke="#f0b44c" stroke-width="2"/><path d="M4 16q3-6 6 0t6 0 6 0 6 0" fill="none" stroke="#f0b44c" stroke-width="2.4" stroke-linecap="round"/></svg>
   Tiamats Voice
  </a>
  <img class="bildmarke" src="${BILDMARKE}" alt="" width="84" height="40">
  <nav aria-label="Hauptnavigation">
   <ul>
    <li><a href="index.html#demo">Ausprobieren</a></li>
    <li><a href="index.html#preise">Preise</a></li>
    <li><a href="index.html#warenkorb">Warenkorb${badge}</a></li>
    <li><button id="marke-abspielen" type="button">Marke abspielen</button></li>
   </ul>
  </nav>
 </div>
</header>`;

      // Bewegungs- und Klangmarke abspielen
      const img = this.querySelector('.bildmarke');
      const btn = this.querySelector('#marke-abspielen');
      const snd = new Audio(KLANG);
      btn.addEventListener('click', () => {
        snd.currentTime = 0;
        img.src = BEWEGUNG + '?t=' + Date.now();   // startet die Animation neu
        snd.play().catch(() => {});
      });
    }
  }

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
<footer>
 <div class="wrap">
  <p><strong>Tiamats Voice</strong> · Österreich</p>
  <p> <a href="aboutUs.html">Über uns</a> · <a href="licence.html">Lizenz</a> · <a href="privacyPolicy.html">Datenschutzerklärung</a> · <a href="barrierefreiheit.html">Barrierefreiheit</a> · <a href="index.html#top">Impressum</a> · <a href="credits.html">Urheberrechtshinweise</a> · <a href="contact.html">Kontakt</a></p>
  <p class="hint">Beispiel-Webshop. Bestellungen werden nicht verarbeitet.</p>
 </div>
</footer>`;
    }
  }

  customElements.define('site-header', SiteHeader);
  customElements.define('site-footer', SiteFooter);
})();
