/* Homepage (editor, 30 Dec 2026): no entries until the reader searches, chooses a letter or asks for all. The arrangement is that of the live site. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, SPA = window.SD_PREVIEW === 1, root = $('rows'), rows = [].slice.call(root.children), q = $('q'), N = $('n'), box = $('results'), panel = $('panel');
  var ALPHABET = { ar: 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي', he: 'אבגדהוזחטיכלמנסעפצקרשת', syc: 'ܐܒܓܕܗܘܙܚܛܝܟܠܡܢܣܥܦܨܩܪܫܬ' }, COL = { he: 0, ar: 1, syc: 2 }, NAME = { ar: 'Arabic', he: 'Hebrew', syc: 'Syriac' };
  var VARIETIES = { ar: 'Classical · Modern Standard', he: 'Biblical · Rabbinic · Medieval · Modern', syc: 'Classical' }, PANEL = ['ar', 'he', 'syc'];
  var FIN = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' }, view = 'home', letter = '', sort = 'ar', W = null, run = 0;
  var num = function (n) { return n.toLocaleString('en-US'); }, families = function (n) { return num(n) + (n === 1 ? ' root family' : ' root families'); };
  /* the root of an entry in a language, as it is sorted; '' if the entry has none in that script */
  var KEY = {}, ORDER = {}, COUNT = {};
  PANEL.forEach(function (L) {
    KEY[L] = rows.map(function (a) {
      var w = (a.children[COL[L]].querySelector('.w') || a.children[COL[L]]).textContent;
      if (L === 'ar') return /^[\u0621-\u064a\u0671]/.test(w) ? w.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, 'ا') : '';
      if (L === 'he') return /^[\u05d0-\u05ea]/.test(w) ? w.replace(/[ךםןףץ]/g, function (c) { return FIN[c]; }) : '';
      return /^[\u0710-\u072f]/.test(w) ? w : '';
    });
    ORDER[L] = rows.map(function (a, i) { return i; }).sort(function (x, y) { var X = KEY[L][x], Y = KEY[L][y]; return (!X - !Y) || X.localeCompare(Y, { ar: 'ar', he: 'he', syc: 'syr' }[L]) || x - y; });
    COUNT[L] = {}; KEY[L].forEach(function (k) { if (k) COUNT[L][k.charAt(0)] = (COUNT[L][k.charAt(0)] || 0) + 1; });
  });
  var placed = '';
  function place() { if (placed !== sort) { ORDER[sort].forEach(function (i) { root.appendChild(rows[i]); }); placed = sort; } }
  function url() { var a = []; if (view === 'search') a.push('q=' + encodeURIComponent(q.value.trim())); if (view === 'all') a.push('browse=all'); if (view === 'letter') a.push('letter=' + encodeURIComponent(letter)); if (sort !== 'ar') a.push('sort=' + sort); return a.length ? '?' + a.join('&') : ''; }
  function draw() {
    var h = '<p class="by">Order by root:</p>';
    PANEL.forEach(function (L) {
      h += '<div class="row"><button type="button" data-sort="' + L + '" aria-pressed="' + (sort === L) + '" title="Order by ' + NAME[L] + ' root"><span class="lang">' + NAME[L] + '</span><span class="varieties">' + VARIETIES[L] + '</span></button><nav class="letters l-' + L + '" lang="' + L + '" dir="rtl" aria-label="' + NAME[L] + ' letters">';
      ALPHABET[L].split('').forEach(function (l) { var n = COUNT[L][l], on = view === 'letter' && sort === L && letter === l;
        h += n ? '<a href="?letter=' + encodeURIComponent(l) + (L !== 'ar' ? '&amp;sort=' + L : '') + '" data-letter="' + l + '" data-lang="' + L + '"' + (on ? ' aria-current="true"' : '') + ' title="' + families(n) + '">' + (l === 'ا' ? 'أ' : l) + '</a>' : '<span aria-hidden="true">' + l + '</span>'; });
      h += '</nav></div>';
    });
    panel.innerHTML = h + '<p class="all"><a href="?browse=all" data-letter="all"' + (view === 'all' ? ' aria-current="true"' : '') + '>Browse all ' + families(rows.length) + '</a></p>';
  }
  function show(on, order) { var n = 0; rows.forEach(function (a, i) { var y = on(i); a.style.display = y ? '' : 'none'; a.style.order = y && order ? order(i) : ''; n += y; }); return n; }
  var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  function english(v) { var IR='ate eaten eat|went gone go|wrote written write|knew known know|drank drunk drink|slept sleep|wept weep|gave given give|took taken take|came come|saw seen see|said say|bore born borne bear|broke broken break|built build|bought buy|sold sell|bound bind|dug dig|drew drawn draw|drove driven drive|fell fallen fall|fled flee|flew flown fly|fought fight|forgot forgotten forget|froze frozen freeze|grew grown grow|heard hear|hid hidden hide|held hold|laid lay|led lead|lay lain lie|lost lose|made make|met meet|ran run|rose risen rise|sat sit|shook shaken shake|shone shine|shot shoot|sank sunk sink|slew slain slay|sowed sown sow|spoke spoken speak|spun spin|stood stand|stole stolen steal|stuck stick|struck stricken strike|swore sworn swear|swam swum swim|taught teach|tore torn tear|told tell|thought think|threw thrown throw|trod trodden tread|wore worn wear|wove woven weave|won win|wrung wring|men man|women woman|feet foot|teeth tooth|geese goose|mice mouse|oxen ox|children child|lice louse|wolves wolf|leaves leaf|knives knife|calves calf|lives life|loaves loaf|thieves thief|wives wife|died dying dead die|lying lie|neighbor neighbour|plow plough|gray grey|color colour|honor honour'.split('|').map(x=>x.split(' '));
let r=null;const all=v.toLowerCase().match(/[a-z]{2,}/g)||[],few=all.filter(w=>w.length>2&&!/^(the|and|for|with|from|one|out|not)$/.test(w));for(const w of few.length?few:all.filter(w=>w!=='to'&&w in W)){const m=new Map(),S=new Set([w,w.replace(/(ies)$/,'y'),w.replace(/(es|s|ed|ing)$/,''),w+'e',...IR.filter(x=>x.includes(w)).flat()]);for(const k in W){const x=k===w?1:S.has(k)||S.has(k.replace(/(es|s|ed|ing)$/,''))?.8:w.length>2&&k.startsWith(w)?.4:0;if(x)for(const [n,y] of W[k])m.set(n,Math.max(m.get(n)||0,x*y))}
r=r?new Map([...r].filter(([n])=>m.has(n)).map(([n,y])=>[n,y+m.get(n)])):m}return r||new Map() }
  var bare = function (x) { return x.replace(/[وياويىءأإآܐܘܝ]/g, ''); };
  function render() {
    var me = ++run, raw = q.value.trim(); if (raw) { view = 'search'; letter = ''; } else if (view === 'search') view = 'home';
    draw(); place(); box.hidden = view === 'home'; document.body.classList.toggle('searching', view === 'search'); document.body.classList.toggle('with-results', view !== 'home');
    if (view === 'home') { N.textContent = ''; return Promise.resolve(); }
    if (view === 'all') { N.textContent = NAME[sort] + ' · ' + families(show(function () { return true; })); return Promise.resolve(); }
    if (view === 'letter') { var c = show(function (i) { return KEY[sort][i].charAt(0) === letter; }); N.innerHTML = NAME[sort] + ' <bdi lang="' + sort + '">' + (letter === 'ا' ? 'أ' : letter) + '</bdi> · ' + families(c); return Promise.resolve(); }
    if (/[a-z]/i.test(raw)) return (W ? Promise.resolve(W) : fetch('search.json').then(function (r) { return r.json(); })).then(function (w) {
      W = w; if (me !== run) return; var top = Array.from(english(raw)).sort(function (x, y) { return y[1] - x[1]; }).slice(0, 60), at = new Map(top.map(function (x, i) { return [x[0], i]; })), n = show(function (i) { return at.has(i); }, function (i) { return at.get(i); });
      N.textContent = n ? '“' + raw + '” · ' + (n === 60 ? 'the first 60 root families' : families(n)) : 'No entry has the English word “' + raw + '”.';
    }, function () { if (me === run) { show(function () { return false; }); N.textContent = 'The English search could not be loaded.'; } });
    var v = raw.normalize('NFD').replace(/[\u0591-\u05c7\u064b-\u065f\u0670\u0730-\u074a]/g, '').replace(/[ךםןףץ]/g, function (c) { return FIN[c]; }), how = '', K = function (i) { return rows[i].dataset.k; };
    var n = show(function (i) { return K(i).includes(v); }, function (i) { return K(i).split(' ').includes(v) ? -1 : 0; });
    if (!n && bare(v).length > 1) { var z = bare(v); n = show(function (i) { return K(i).split(' ').some(function (x) { return bare(x) === z; }); }); if (n) how = '. No entry has this spelling; these have the same letters, vowel letters aside.'; }
    N.innerHTML = n ? '“<bdi>' + esc(raw) + '</bdi>” · ' + families(n) + how : 'No entry for “<bdi>' + esc(raw) + '</bdi>”.'; return Promise.resolve();
  }
  function push(replace) { if (SPA) return; try { history[replace ? 'replaceState' : 'pushState'](null, '', location.pathname + url()); } catch (e) { /* not allowed here */ } }
  function reveal() { var over = N.getBoundingClientRect().top - innerHeight * 0.5; if (over > 0) scrollBy({ top: over, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  function read() { var u = new URLSearchParams(location.search), l = (u.get('letter') || '').replace(/[أإآ]/, 'ا'); sort = NAME[u.get('sort')] ? u.get('sort') : 'ar'; q.value = u.get('q') || ''; view = 'home'; letter = '';
    if (u.get('browse') === 'all') view = 'all'; else if (l.length === 1 && COUNT[sort][l]) { view = 'letter'; letter = l; } }
  panel.addEventListener('click', function (e) {
    var a = e.target.closest('[data-letter],[data-sort]'); if (!a || ((e.ctrlKey || e.metaKey || e.shiftKey) && a.href)) return; e.preventDefault();
    if (a.dataset.sort) { sort = a.dataset.sort; if (view === 'letter') { view = 'home'; letter = ''; } render(); push(); var f = panel.querySelector('[data-sort="' + sort + '"]'); if (f) f.focus(); return; }
    q.value = ''; if (a.dataset.letter === 'all') { view = 'all'; letter = ''; } else { view = 'letter'; letter = a.dataset.letter; sort = a.dataset.lang; }
    render(); push(); reveal(); f = panel.querySelector('[aria-current]'); if (f) f.focus({ preventScroll: true });
  });
  q.addEventListener('input', function () { if (!q.value.trim()) { view = 'home'; letter = ''; } render(); push(true); });
  q.addEventListener('keydown', function (e) { if (e.key === 'Escape' && q.value) { e.preventDefault(); q.value = ''; q.dispatchEvent(new Event('input')); } });
  $('clear').onclick = function () { q.value = ''; q.dispatchEvent(new Event('input')); q.focus(); };
  if (SPA) { render(); return; }
  var h = location.hash.slice(1); if (/^R\d{4}$/.test(h)) location.replace('entry/' + h.slice(1)); else if (/^(about|sources|compiler|correspondences)$/.test(h)) location.replace(h + '.html');
  var S = null; try { S = sessionStorage; } catch (e) { /* no storage */ }
  addEventListener('popstate', function () { read(); render(); });
  function save() { try { S.setItem('sd-list', JSON.stringify({ q: view === 'search' ? q.value.trim() : '', view: view, url: url(), y: scrollY })); } catch (e) { /* no storage */ } }
  addEventListener('pagehide', save); root.addEventListener('click', save);
  read(); var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0] || {}).type, st = null; try { if (S.getItem('sd-return') || nav === 'back_forward' || nav === 'reload') st = JSON.parse(S.getItem('sd-list')); S.removeItem('sd-return'); } catch (e) { /* no storage */ }
  render().then(function () { if (!st || st.url !== url()) return; if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; var moved = false; ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (n) { addEventListener(n, function () { moved = true; }, { once: true, passive: true }); });
    var put = function () { if (!moved) scrollTo(0, st.y || 0); }; put(); requestAnimationFrame(put); if (document.fonts) document.fonts.ready.then(put); });
})();
