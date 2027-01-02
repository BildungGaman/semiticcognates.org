/* Return to the list as the reader left it; copy buttons. Every page reads fully without this script. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, S = sessionStorageSafe();
  function sessionStorageSafe() { try { sessionStorage.setItem('sd-t', '1'); sessionStorage.removeItem('sd-t'); return sessionStorage; } catch (e) { return { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} }; } }
  var back = document.querySelector('.back'), cite = document.querySelector('.cite'); if (!back || !cite) return;   /* ---- an entry */
  var u = null; try { u = JSON.parse(S.getItem('sd-list')); } catch (e) { /* none */ }
  if (u && u.view && u.view !== 'home') {
    back.textContent = u.q ? '← Back to results for “' + u.q + '”' : '← Back to the list';
    back.href = back.getAttribute('href') + u.url;
    back.addEventListener('click', function (e) { if (!e.ctrlKey && !e.metaKey && !e.shiftKey) S.setItem('sd-return', '1'); });
  }
  function old(x) { return new Promise(function (ok, no) { var a = document.createElement('textarea'), d = false; a.value = x; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try { d = document.execCommand('copy'); } catch (e) { /* refused */ } a.remove(); d ? ok() : no(); }); }
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (x) {
    var label = x.textContent; x.hidden = false;
    x.addEventListener('click', function () { var s = x.getAttribute('data-copy');
      (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(s).catch(function () { return old(s); }) : old(s))
        .then(function () { x.textContent = 'Copied'; }, function () { x.textContent = 'Select and copy'; }).then(function () { setTimeout(function () { x.textContent = label; }, 1800); }); });
  });
})();
