(function (global) {
  const RepoSync = global.RepoSync || {};
  function slugify(text) {
    return String(text).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }
  function safeText(el) { return el ? (el.textContent || el.innerText || "").trim() : ""; }
  function safeAttr(el, attr) { return el ? (el.getAttribute(attr) || "") : ""; }
  function debounce(fn, delayMs) {
    let timer = null;
    return function (...args) { clearTimeout(timer); timer = setTimeout(() => fn.apply(this, args), delayMs); };
  }
  function retryDelay(attempt, base, max) {
    const exp = Math.min(max, base * Math.pow(2, attempt));
    return Math.floor(exp + Math.random() * 0.3 * exp);
  }
  function nowIso() { return new Date().toISOString(); }
  function firstMatch(selectors, root = document) {
    for (const sel of selectors) {
      try { const el = root.querySelector(sel); if (el) return el; } catch (e) {}
    }
    return null;
  }
  function tryEach(fns) {
    for (const fn of fns) {
      try { const r = fn(); if (r) return r; } catch (e) {}
    }
    return null;
  }
  RepoSync.Utils = { slugify, safeText, safeAttr, debounce, retryDelay, nowIso, firstMatch, tryEach };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
