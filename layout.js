/* Gemeinsamer Header und Footer für alle Seiten von Tiamats Voice.
   Änderungen hier gelten automatisch auf jeder Seite. */
(function () {
  // Dateinamen an einer Stelle pflegen
  const BILDMARKE = 'Tiamats_Voice_Bildmarke.svg';  // stehendes Bild
  const BEWEGUNG  = 'Tiamats_Voice_Bewegungsmarke.svg';          // Animation
  const KLANG     = 'Tiamats_Voice_Klangmarke.wav';  // Klang

  // Cookie-Einwilligung (Demo): Schlüssel im lokalen Speicher
  const CONSENT_KEY = 'tv-consent';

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
  <p> <a href="aboutUs.html">Über uns</a> · <a href="licence.html">Lizenz</a> · <a href="privacyPolicy.html">Datenschutzerklärung</a> · <a href="barrierefreiheit.html">Barrierefreiheit</a> · <a href="legalNotice.html">Impressum</a> · <a href="credits.html">Urheberrechtshinweise</a> · <a href="contact.html">Kontakt</a> · <a href="#" id="consent-open">Cookie-Einstellungen</a></p>
  <p class="hint">Beispiel-Webshop. Bestellungen werden nicht verarbeitet.</p>
 </div>
</footer>
<style>
 #consent [hidden] { display:none !important; }
 #consent .consent-options { border:0; margin:1rem 0; padding:0; }
 #consent .consent-options legend { font-weight:700; margin-bottom:.5rem; padding:0; }
 #consent .consent-option { display:block; margin:.6rem 0; }
 #consent .consent-option input { margin-right:.5rem; }
 #consent .consent-option small { display:block; margin-left:1.6rem; opacity:.8; }
</style>
<div id="consent" role="dialog" aria-labelledby="consent-h" aria-describedby="consent-t" tabindex="-1" hidden>
 <div class="wrap">
  <h2 id="consent-h">Cookies und Analyse</h2>
  <p id="consent-t">Wir verwenden notwendige Cookies für den Betrieb der Seite. Mit Ihrer Einwilligung nutzen wir
  außerdem weitere Dienste, zum Beispiel ein Analyse-Tool (Beispiel-Analytics), um die Nutzung der Seite auszuwerten.
  Details dazu finden Sie in der <a href="privacyPolicy.html">Datenschutzerklärung</a>.
  </p>

  <fieldset class="consent-options" id="consent-settings" hidden>
   <legend>Einstellungen</legend>
   <label class="consent-option">
    <input type="checkbox" id="consent-c-necessary" checked disabled>
    Notwendig
    <small>Erforderlich für den Betrieb der Seite, zum Beispiel Warenkorb und Ihre Cookie-Auswahl. Kann nicht abgewählt werden.</small>
   </label>
   <label class="consent-option">
    <input type="checkbox" id="consent-c-preferences">
    Komfort
    <small>Merkt sich Einstellungen wie Ihre Auswahl in der Demo.</small>
   </label>
   <label class="consent-option">
    <input type="checkbox" id="consent-c-analytics">
    Analyse
    <small>Hilft uns zu verstehen, wie die Seite genutzt wird (Seitenaufrufe, Klicks, Verweildauer).</small>
   </label>
   <label class="consent-option">
    <input type="checkbox" id="consent-c-marketing">
    Marketing
    <small>Wird für personalisierte Inhalte und Werbung genutzt (in dieser Demo ohne Funktion).</small>
   </label>
  </fieldset>

  <p>
   <button class="btn" id="consent-yes" type="button">Alle akzeptieren</button>
   <button class="btn" id="consent-settings-toggle" type="button" aria-expanded="false" aria-controls="consent-settings">Einstellungen</button>
   <button class="btn" id="consent-save" type="button" hidden>Auswahl speichern</button>
   <button class="btn" id="consent-no" type="button">Alle ablehnen</button>
  </p>
 </div>
</div>`;

      this.initConsent();
    }

    initConsent() {
      const box      = this.querySelector('#consent');
      const opener   = this.querySelector('#consent-open');
      const yes      = this.querySelector('#consent-yes');
      const no       = this.querySelector('#consent-no');
      const toggle   = this.querySelector('#consent-settings-toggle');
      const save     = this.querySelector('#consent-save');
      const settings = this.querySelector('#consent-settings');

      const cPref = this.querySelector('#consent-c-preferences');
      const cAna  = this.querySelector('#consent-c-analytics');
      const cMkt  = this.querySelector('#consent-c-marketing');

      const REJECTED = { necessary: true, preferences: false, analytics: false, marketing: false };
      const ALL      = { necessary: true, preferences: true,  analytics: true,  marketing: true  };

      // Gespeicherte Auswahl lesen (auch alte Werte 'all' / 'necessary' / 'rejected' werden verstanden)
      const read = () => {
        let raw = null;
        try { raw = localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
        if (!raw) return null;
        if (raw === 'all') return { ...ALL };
        if (raw === 'necessary' || raw === 'rejected') return { ...REJECTED };
        try {
          const p = JSON.parse(raw);
          return {
            necessary: true,
            preferences: !!p.preferences,
            analytics: !!p.analytics,
            marketing: !!p.marketing
          };
        } catch (e) { return null; }
      };
      const write = c => { try { localStorage.setItem(CONSENT_KEY, JSON.stringify(c)); } catch (e) {} };

      // Gemockte Analyse: schreibt nur in die Konsole, sendet nichts
      let analyticsRunning = false;
      let analyticsAllowed = false;
      const startAnalytics = () => {
        analyticsAllowed = true;
        if (analyticsRunning) return;   // Listener nur einmal registrieren
        analyticsRunning = true;

        const log = (event, data) => {
          if (!analyticsAllowed) return;   // nach Widerruf nichts mehr protokollieren
          const entry = { event, data, page: location.pathname, time: new Date().toISOString() };
          console.log('[Beispiel-Analytics]', entry);
          try {
            const list = JSON.parse(localStorage.getItem('tv-analytics') || '[]');
            list.push(entry);
            localStorage.setItem('tv-analytics', JSON.stringify(list.slice(-50)));
          } catch (e) {}
        };

        // Seitenaufruf
        log('pageview', { referrer: document.referrer || 'direkt', screen: screen.width + 'x' + screen.height });

        // Klicks auf Buttons und Links
        document.addEventListener('click', e => {
          const el = e.target.closest('a, button');
          if (el) log('click', { text: (el.textContent || '').trim().slice(0, 40) });
        });

        // Verweildauer beim Verlassen der Seite
        const start = Date.now();
        window.addEventListener('pagehide', () => {
          log('time_on_page', { seconds: Math.round((Date.now() - start) / 1000) });
        });
      };

      const stopAnalytics = () => {
        analyticsAllowed = false;
        // Bereits gespeicherte Analysedaten bei Widerruf löschen
        try { localStorage.removeItem('tv-analytics'); } catch (e) {}
      };

      const applyConsent = c => {
        if (c.analytics) startAnalytics(); else stopAnalytics();
        // Hier könnten weitere Dienste für c.preferences und c.marketing gestartet bzw. gestoppt werden
      };

      const showSettings = show => {
        settings.hidden = !show;
        save.hidden = !show;
        toggle.setAttribute('aria-expanded', String(show));
        toggle.textContent = show ? 'Zurück' : 'Einstellungen';
      };

      const fillCheckboxes = c => {
        cPref.checked = c.preferences;
        cAna.checked  = c.analytics;
        cMkt.checked  = c.marketing;
      };

      const choose = c => {
        write(c);
        applyConsent(c);
        box.hidden = true;
        showSettings(false);
        opener.focus({ preventScroll: true });   // Fokus zurückgeben, ohne zum Footer zu scrollen
      };

      const saved = read();
      if (saved) {
        applyConsent(saved);
        fillCheckboxes(saved);
      } else {
        box.hidden = false;
      }

      yes.addEventListener('click', () => { fillCheckboxes(ALL); choose({ ...ALL }); });
      no.addEventListener('click',  () => { fillCheckboxes(REJECTED); choose({ ...REJECTED }); });

      toggle.addEventListener('click', () => showSettings(settings.hidden));

      save.addEventListener('click', () => {
        choose({
          necessary: true,
          preferences: cPref.checked,
          analytics: cAna.checked,
          marketing: cMkt.checked
        });
      });

      // Widerruf bzw. Änderung der Auswahl
      opener.addEventListener('click', e => {
        e.preventDefault();
        const current = read();
        if (current) fillCheckboxes(current);
        box.hidden = false;
        box.focus();
      });
    }
  }

  customElements.define('site-header', SiteHeader);
  customElements.define('site-footer', SiteFooter);
})();
