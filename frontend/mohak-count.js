/* VaaniSetu's own copy of the visit counter in github.com/17mohak/portfolio (optimus/public/t.js), so that no other
   site runs code on a page that holds someone's document. Changes there are carried over by hand.
   A page view is sent as "/@vaanisetu/path" and a named action as "@vaanisetu action", to GoatCounter: no cookies,
   no query strings, nothing from a document. */
(function () {
  var tag = document.currentScript, id = tag && tag.getAttribute("data-project"), host = location.hostname;
  if (!id || !navigator.sendBeacon || navigator.webdriver) return;
  /* my own addresses only, old and new: the repos are public, and someone else's copy is not my visitor */
  if (!/(^|\.)mohak\.codes$|^(thefineprint|fairvalue|synapse-gpt2|vaanisetu|smartclassscheduler)\.web\.app$|^crawl-rover\.mohak2k6\.workers\.dev$|^biosync-gd6f\.vercel\.app$/.test(host)) return;
  /* GoatCounter's switch: open a page with #toggle-goatcounter to stop counting this browser on that one address */
  try {
    if (location.hash === "#toggle-goatcounter") localStorage.skipgc = localStorage.skipgc === "t" ? "" : "t";
    if (localStorage.skipgc === "t") return;
  } catch (e) {}

  var RECORD = /^(\d+(-.*)?|[0-9a-f]{8}-[0-9a-f-]{27}|(?=[^-]*\d)(?=[^-]*[a-z])[A-Za-z0-9_]{12,}|[^/]*@[^/]*|.{48,})$/i;
  /* a long mix of capitals, small letters and digits is a key, hyphens or not */
  var TOKEN = /^(?=.{16,}$)(?=.*[A-Z])(?=.*[a-z])(?=.*\d)[\w-]+$/;
  var clean = function (path) {
    return path.split("/").map(function (part) { return RECORD.test(part) || TOKEN.test(part) ? ":id" : part; }).join("/").replace(/\/+$/, "").slice(0, 120);
  };
  var send = function (name, event, from) {
    var q = { p: name, t: name, r: from || "", s: [screen.width, screen.height, window.devicePixelRatio || 1].join(","), rnd: Math.random().toString(36).slice(2, 7) };
    if (event) q.e = "true";
    navigator.sendBeacon("https://mohak.goatcounter.com/count?" + new URLSearchParams(q));
  };

  var last = null;
  var view = function (from) {
    var path = clean(location.pathname);
    if (path === last) return;
    last = path;
    send("/@" + id + (path || "/"), false, from);
  };
  var label = new URLSearchParams(location.search).get("ref");
  view(label && /^[a-z0-9-]{2,40}$/.test(label) ? label : document.referrer.indexOf(location.origin + "/") === 0 ? "" : document.referrer);
  ["pushState", "replaceState"].forEach(function (how) {
    var go = history[how];
    history[how] = function () { var out = go.apply(this, arguments); view(""); return out; };
  });
  addEventListener("popstate", function () { view(""); });

  /* for a key action: window.mohakTrack && window.mohakTrack("checked"), or data-track="checked" on what is clicked */
  window.mohakTrack = function (action) {
    if (/^[a-z][a-z-]{1,30}$/.test(action)) send("@" + id + " " + action, true, "");
  };
  document.addEventListener("click", function (e) {
    var el = e.target instanceof Element && e.target.closest("[data-track]");
    if (el) window.mohakTrack(el.getAttribute("data-track"));
  }, true);
})();
