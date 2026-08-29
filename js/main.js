/* =========================================================================
   Logica del sito: header, menu, comparse, contatori, portfolio filtrabile,
   scheda progetto e invio del modulo contatti.
   Nessuna dipendenza esterna.
   ========================================================================= */
(function () {
  'use strict';

  var ridotto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  document.addEventListener('DOMContentLoaded', function () {
    annoCorrente();
    header();
    comparse();
    contatori();
    portfolio();
    modulo();
    heroVideoSePresente();
    heroInPausaFuoriSchermo();
  });

  /* ---------- la clip si ferma quando l'hero non e a schermo ---------- */
  function heroInPausaFuoriSchermo() {
    var hero = $('#hero');
    if (!hero || !('IntersectionObserver' in window)) { return; }
    var video = $('#heroVideo');
    var io = new IntersectionObserver(function (entries) {
      var visibile = entries[0].isIntersecting;
      hero.classList.toggle('is-paused', !visibile);
      if (video && video.src) {
        if (visibile) { video.play().catch(function () {}); } else { video.pause(); }
      }
    }, { threshold: 0 });
    io.observe(hero);
  }

  /* ---------- anno nel footer ---------- */
  function annoCorrente() {
    $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  }

  /* ---------- header: sfondo allo scroll, menu mobile, voce attiva ---------- */
  function header() {
    var head = $('#siteHeader');
    var burger = $('#burger');
    var menu = $('#mobileMenu');
    var toggle = $('#themeToggle');
    if (!head) { return; }

    var onScroll = function () {
      head.classList.toggle('is-stuck', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (burger && menu) {
      var chiudi = function () {
        burger.classList.remove('is-open');
        menu.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('no-scroll');
      };
      burger.addEventListener('click', function () {
        var aperto = menu.classList.toggle('is-open');
        burger.classList.toggle('is-open', aperto);
        burger.setAttribute('aria-expanded', aperto ? 'true' : 'false');
        document.body.classList.toggle('no-scroll', aperto);
      });
      $$('a', menu).forEach(function (a) { a.addEventListener('click', chiudi); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { chiudi(); } });
    }

    if (toggle) {
      toggle.addEventListener('click', function () { window.tramarinToggleTheme(); });
    }

    /* voce di menu attiva in base alla sezione visibile */
    var sezioni = $$('main section[id]');
    var voci = $$('.nav a');
    if (!sezioni.length || !voci.length || !('IntersectionObserver' in window)) { return; }
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) { return; }
        voci.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href').indexOf('#' + en.target.id) > -1);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sezioni.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- comparsa progressiva dei blocchi ---------- */
  function comparse() {
    var el = $$('.reveal');
    if (!el.length) { return; }
    if (ridotto || !('IntersectionObserver' in window)) {
      el.forEach(function (n) { n.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); obs.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.06 });
    el.forEach(function (n) { io.observe(n); });
  }

  /* ---------- contatori ---------- */
  function contatori() {
    var nums = $$('[data-to]');
    if (!nums.length) { return; }
    var vai = function (el) {
      var meta = parseInt(el.getAttribute('data-to'), 10) || 0;
      if (ridotto) { el.firstChild.nodeValue = String(meta); return; }
      var durata = 1500, avvio = null;
      var step = function (t) {
        if (avvio === null) { avvio = t; }
        var p = Math.min((t - avvio) / durata, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.firstChild.nodeValue = String(Math.round(meta * eased));
        if (p < 1) { requestAnimationFrame(step); }
      };
      requestAnimationFrame(step);
    };
    if (!('IntersectionObserver' in window)) { nums.forEach(vai); return; }
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { vai(en.target); obs.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* ---------- portfolio: griglia, filtri, scheda ---------- */
  var ETICHETTE = {
    residenziale: 'Civile residenziale',
    industriale: 'Industriale',
    condominiale: 'Condominiale',
    completato: 'Completato',
    'in-corso': 'In corso'
  };

  function portfolio() {
    var griglia = $('#gridProjects');
    var dati = window.TRAMARIN_PROGETTI;
    if (!griglia || !dati) { return; }

    var filtro = { stato: 'tutti', ambito: 'tutti' };

    /* --- card --- */
    griglia.innerHTML = dati.map(function (p) {
      var media = p.cover
        ? '<img src="' + p.cover + '" alt="' + p.titolo + '" loading="lazy" decoding="async">'
        : '<div class="card__ph"><span>Servizio fotografico<br>in aggiornamento</span></div>';
      var tag = p.stato === 'in-corso'
        ? '<span class="tag tag--live">Cantiere in corso</span>'
        : '<span class="tag">Completato</span>';
      return '' +
        '<button class="card" type="button" data-id="' + p.id + '" data-stato="' + p.stato + '" data-ambito="' + p.ambito + '" aria-label="Apri la scheda del progetto ' + p.titolo + '">' +
          '<div class="card__media">' + tag + media + '</div>' +
          '<div class="card__body">' +
            '<h3>' + p.titolo + '</h3>' +
            '<div class="card__meta"><span>' + p.luogo + '</span><span style="color:var(--accent)">' + ETICHETTE[p.ambito] + '</span></div>' +
            '<p>' + p.claim + '</p>' +
          '</div>' +
        '</button>';
    }).join('') + '<div class="empty-state" id="emptyState" hidden>' +
        '<h3>Nessuna case history in questa selezione</h3>' +
        '<p>Stiamo raccogliendo il materiale fotografico di questo ambito. Nel frattempo puoi scriverci: raccontiamo volentieri gli interventi gi&agrave; realizzati.</p>' +
        '<a class="btn" href="#contatti" style="margin-top:24px"><span>Parliamone</span><span class="arw">&rarr;</span></a>' +
      '</div>';

    var cards = $$('.card', griglia);
    var vuoto = $('#emptyState');

    /* --- filtri --- */
    function applica() {
      var visibili = 0;
      cards.forEach(function (c) {
        var ok = (filtro.stato === 'tutti' || c.dataset.stato === filtro.stato) &&
                 (filtro.ambito === 'tutti' || c.dataset.ambito === filtro.ambito);
        c.classList.toggle('is-hidden', !ok);
        if (ok) { visibili++; }
      });
      if (vuoto) { vuoto.hidden = visibili > 0; }
    }

    function conta(gruppo, valore) {
      if (valore === 'tutti') {
        return dati.filter(function (p) {
          return gruppo === 'stato'
            ? (filtro.ambito === 'tutti' || p.ambito === filtro.ambito)
            : (filtro.stato === 'tutti' || p.stato === filtro.stato);
        }).length;
      }
      return dati.filter(function (p) {
        return gruppo === 'stato'
          ? p.stato === valore && (filtro.ambito === 'tutti' || p.ambito === filtro.ambito)
          : p.ambito === valore && (filtro.stato === 'tutti' || p.stato === filtro.stato);
      }).length;
    }

    function aggiornaConteggi() {
      $$('.f-btn').forEach(function (b) {
        var box = $('.cnt', b);
        if (box) { box.textContent = conta(b.dataset.group, b.dataset.value); }
      });
    }

    $$('.f-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var g = b.dataset.group;
        filtro[g] = b.dataset.value;
        $$('.f-btn[data-group="' + g + '"]').forEach(function (x) {
          x.classList.toggle('is-on', x === b);
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
        applica();
        aggiornaConteggi();
      });
    });

    applica();
    aggiornaConteggi();

    /* --- scheda progetto --- */
    var lb = $('#lightbox');
    var lbBox = $('#lightboxBox');
    var ultimoFocus = null;

    function apri(id) {
      var p = dati.filter(function (x) { return x.id === id; })[0];
      if (!p || !lb || !lbBox) { return; }
      ultimoFocus = document.activeElement;
      var imgs = p.gallery.length
        ? '<div class="lb__gallery">' + p.gallery.map(function (src, i) {
            return '<img src="' + src + '" alt="' + p.titolo + ' - immagine ' + (i + 1) + '" loading="lazy" decoding="async"' + (i === 0 ? ' class="is-hero"' : '') + '>';
          }).join('') + '</div>'
        : '';
      lbBox.innerHTML =
        '<div class="lb__head">' +
          '<p class="eyebrow" style="margin:0">' + ETICHETTE[p.stato] + '</p>' +
          '<h3>' + p.titolo + '</h3>' +
          '<p class="muted" style="margin-top:10px">' + p.luogo + '</p>' +
        '</div>' +
        imgs +
        '<div class="lb__body">' +
          '<p class="lead">' + p.claim + '</p>' +
          '<p style="margin-top:20px">' + p.testo + '</p>' +
          '<dl class="lb__facts">' +
            '<div><dt>Ambito</dt><dd>' + ETICHETTE[p.ambito] + '</dd></div>' +
            '<div><dt>Stato</dt><dd>' + ETICHETTE[p.stato] + '</dd></div>' +
            '<div><dt>Luogo</dt><dd>' + p.luogo + '</dd></div>' +
            (p.anno ? '<div><dt>Anno</dt><dd>' + p.anno + '</dd></div>' : '') +
          '</dl>' +
          '<a class="btn" href="#contatti" data-close style="margin-top:32px"><span>Un progetto simile?</span><span class="arw">&rarr;</span></a>' +
        '</div>';
      lb.classList.add('is-open');
      document.body.classList.add('no-scroll');
      $('#lightboxClose').focus();
      try { history.replaceState(null, '', '#p-' + p.id); } catch (e) { /* file:// */ }
    }

    function chiudi() {
      if (!lb) { return; }
      lb.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
      lbBox.innerHTML = '';
      try { history.replaceState(null, '', '#portfolio'); } catch (e) { /* file:// */ }
      if (ultimoFocus) { ultimoFocus.focus(); }
    }

    cards.forEach(function (c) {
      c.addEventListener('click', function () { apri(c.dataset.id); });
    });
    if (lb) {
      $('#lightboxClose').addEventListener('click', chiudi);
      $('#lightboxScrim').addEventListener('click', chiudi);
      lb.addEventListener('click', function (e) {
        if (e.target.closest('[data-close]')) { chiudi(); }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && lb.classList.contains('is-open')) { chiudi(); }
      });
    }

    /* apertura diretta da link condiviso: index.html#p-bellano */
    if (location.hash.indexOf('#p-') === 0) {
      apri(location.hash.slice(3));
    }
  }

  /* ---------- modulo contatti (Web3Forms) ---------- */
  function modulo() {
    var form = $('#contactForm');
    if (!form) { return; }
    var stato = $('#formStatus');
    var invia = $('#submitBtn');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var chiave = form.querySelector('[name="access_key"]');
      stato.className = 'form-status';

      if (!chiave || !chiave.value || chiave.value.indexOf('INSERIRE') === 0) {
        stato.className = 'form-status err';
        stato.innerHTML = 'Modulo non ancora attivo: manca la Access Key di Web3Forms. ' +
          'Nel frattempo scrivici a <a href="mailto:' + window.TRAMARIN.email + '" style="text-decoration:underline">' +
          window.TRAMARIN.email + '</a> o chiama il ' + window.TRAMARIN.telUfficio + '.';
        return;
      }

      invia.disabled = true;
      stato.textContent = 'Invio in corso...';

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      })
        .then(function (r) { return r.json(); })
        .then(function (r) {
          if (r.success) {
            stato.className = 'form-status ok';
            stato.textContent = 'Richiesta inviata. Ti ricontattiamo al piu presto.';
            form.reset();
          } else {
            throw new Error(r.message || 'errore');
          }
        })
        .catch(function () {
          stato.className = 'form-status err';
          stato.innerHTML = 'Invio non riuscito. Scrivici a <a href="mailto:' + window.TRAMARIN.email +
            '" style="text-decoration:underline">' + window.TRAMARIN.email + '</a>.';
        })
        .then(function () { invia.disabled = false; });
    });
  }

  /* ---------- se in futuro arriva un video vero, prende il posto della sequenza ---------- */
  function heroVideoSePresente() {
    var hero = $('#hero');
    var video = $('#heroVideo');
    if (!hero || !video) { return; }
    var sorgente = video.getAttribute('data-src');
    if (!sorgente) { video.remove(); return; }
    video.src = sorgente;
    video.addEventListener('loadeddata', function () { hero.classList.add('has-video'); });
  }
})();
