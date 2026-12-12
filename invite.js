// The invite page. GitHub Pages has no rewrites, so /invite/<CODE> is answered
// by 404.html; this script reads the code out of the address and fills the page
// in. Nothing is sent anywhere: no request, no counter, no storage.
(function () {
  'use strict';

  // Letters and digits only, six of them, exactly what the app accepts.
  function codeFrom(pathname) {
    var m = /^\/invite\/([A-Za-z0-9]{6})\/?$/.exec(pathname || '');
    return m ? m[1].toUpperCase() : null;
  }

  // A party can live on somebody's own server; the invite then names it.
  function serverFrom(search) {
    var raw;
    try {
      raw = new URLSearchParams(search || '').get('server');
    } catch (e) {
      return null;
    }
    if (!raw) return null;
    raw = raw.trim().replace(/\/+$/, '');
    return raw ? raw : null;
  }

  function deepLink(code, server) {
    var base = 'tune13://party/' + code;
    return server ? base + '?server=' + encodeURIComponent(server) : base;
  }

  // The web player lives under /app/ on this same host. A static host has no
  // rewrites, so a hard refresh inside the player is answered here: hand the
  // path back to the player and send the browser to it.
  function isAppPath(pathname) {
    return /^\/app(\/|$)/.test(pathname || '');
  }

  function show(location) {
    var code = codeFrom(location.pathname);
    var server = serverFrom(location.search);
    var byId = function (id) { return document.getElementById(id); };
    var codeEl = byId('code');
    var openEl = byId('open');
    var hintEl = byId('hint');
    var badEl = byId('bad');
    var leadEl = byId('lead');
    if (!code) {
      if (badEl) badEl.hidden = false;
      return;
    }
    if (codeEl) { codeEl.textContent = code; codeEl.hidden = false; }
    if (openEl) { openEl.href = deepLink(code, server); openEl.hidden = false; }
    if (hintEl) hintEl.hidden = false;
    if (leadEl) leadEl.textContent = 'Party code ' + code + ' · open it in Tune 13';
    document.title = 'Join ' + code + ' · Tune 13';
  }

  if (typeof document !== 'undefined') {
    if (isAppPath(window.location.pathname)) {
      try {
        sessionStorage.setItem('tune13:path', window.location.pathname + window.location.search + window.location.hash);
      } catch (e) {}
      window.location.replace('/app/');
    } else if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { show(window.location); });
    } else {
      show(window.location);
    }
  }

  // For the tests that run this file under node.
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { codeFrom: codeFrom, serverFrom: serverFrom, deepLink: deepLink, isAppPath: isAppPath };
  }
})();
