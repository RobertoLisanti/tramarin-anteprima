/* =========================================================================
   Tema chiaro / scuro.
   Il sito nasce scuro (taglio cinematografico); la preferenza dell'utente
   viene salvata in localStorage. Questo file va incluso PRIMA del rendering
   del body per evitare il lampo di tema sbagliato.
   ========================================================================= */
(function () {
  var KEY = 'tramarin-theme';
  var salvato = null;
  try { salvato = localStorage.getItem(KEY); } catch (e) { /* storage non disponibile */ }
  document.documentElement.setAttribute('data-theme', salvato === 'light' ? 'light' : 'dark');

  window.tramarinToggleTheme = function () {
    var ora = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', ora);
    try { localStorage.setItem(KEY, ora); } catch (e) { /* nulla da fare */ }
    return ora;
  };
})();
