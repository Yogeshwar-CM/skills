/* Anonymous visit counts with GoatCounter: no cookies, nothing about who you are. The page never waits for it. */
(function () {
  window.stat = function () {};
  if (location.host !== 'yogeshwar-cm.github.io') return;
  var wait = [], ready = false;
  function count(o) { if (!ready) { wait.push(o); return; } try { window.goatcounter.count(o); } catch (e) { /* counting must never break the page */ } }
  window.goatcounter = { no_onload: true, no_events: true };
  window.stat = function (name) { count({ path: name, title: name, event: true }); };
  count({});
  addEventListener('load', function () {
    var s = document.createElement('script');
    s.async = true; s.crossOrigin = 'anonymous'; s.src = 'https://gc.zgo.at/count.v5.js';
    s.integrity = 'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ';
    s.setAttribute('data-goatcounter', 'https://yogeshwar.goatcounter.com/count');
    s.onload = function () { ready = true; wait.splice(0).forEach(count); };
    document.head.appendChild(s);
  });
})();
