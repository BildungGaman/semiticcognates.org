// Search on the home page. Loads data/index.json once, matches in any script, ignoring vowel points.
(function () {
  var box = document.getElementById('q'); if (!box) return;
  var out = document.getElementById('results'), idx = null, LANGS = ['Arabic', 'Hebrew', 'Syriac'], CODES = ['ar', 'he', 'syc'];
  function norm(s) {
    s = (s || '').normalize('NFD').replace(/[֑-ׇً-ٰٟۖ-ۭܰ-݊̀-ͯـ]/g, '');
    return s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase();
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function card(e) {
    var h = '<li><a class="trip" href="e/' + e[0] + '.html">';
    for (var i = 0; i < 3; i++) {
      h += '<div class="cell' + (e[1][i] ? '' : ' none') + '" data-l="' + CODES[i] + '"><span class="lang">' + LANGS[i] + '</span>' +
        (e[1][i] ? '<span class="root s-' + CODES[i] + '" lang="' + CODES[i] + '" dir="rtl">' + esc(e[1][i]) + '</span>' : '<span class="root empty">—</span>') +
        '<span class="gloss">' + esc(e[2][i] || (e[1][i] ? '' : 'no cognate established')) +
        (e[3][i] ? '<span class="tag t-' + e[3][i] + '">' + e[3][i] + '</span>' : '') + '</span></div>';
    }
    return h + '</a></li>';
  }
  function run() {
    var q = norm(box.value.trim());
    if (!q) { out.innerHTML = ''; history.replaceState(null, '', location.pathname); return; }
    var terms = q.split(/\s+/), hits = [], rootHits = [];
    for (var k = 0; k < idx.length; k++) {
      var e = idx[k], hay = e[4], ok = true;
      for (var t = 0; t < terms.length; t++) if (hay.indexOf(terms[t]) < 0) { ok = false; break; }
      if (!ok) continue;
      var exact = e[1].some(function (r) { return r && norm(r) === q; });
      (exact ? rootHits : hits).push(e);
    }
    var all = rootHits.concat(hits);
    out.innerHTML = '<li class="count" aria-live="polite">' + (all.length ? all.length + (all.length === 1 ? ' entry' : ' entries') + (all.length > 60 ? ', first 60 shown' : '') : 'No entries match. Try the bare consonants of the root, or an English meaning.') + '</li>' +
      all.slice(0, 60).map(card).join('');
    history.replaceState(null, '', '?q=' + encodeURIComponent(box.value.trim()));
  }
  var timer;
  function load(cb) {
    if (idx) return cb();
    fetch('data/index.json').then(function (r) { return r.json(); }).then(function (d) { idx = d; cb(); })
      .catch(function () { out.innerHTML = '<li class="count">The search index did not load. Reload the page, or use Browse.</li>'; });
  }
  box.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { load(run); }, 120); });
  var p = new URLSearchParams(location.search).get('q'); if (p) { box.value = p; load(run); }
})();
