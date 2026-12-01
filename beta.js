/* ═══ BETA MODE (hidden per-user easter egg) ═══ */

window.isBeta = function () { return document.body.classList.contains('beta'); };

/* line icon set (24x24, 1.5 stroke, currentColor) */
window.ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  star: '<path d="M12 3.4l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
  starFill: '<path fill="currentColor" stroke="none" d="M12 3.4l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
  utensils: '<path d="M7 3v7a2 2 0 0 0 4 0V3"/><path d="M9 3v18"/><path d="M17 3c-1.6 0-2.6 1.4-2.6 3 0 2.3 2.4 2 2.4 3.8 0 1.7-1 3-2.4 3"/><path d="M16 3v18"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  box: '<path d="M21 8v8a2 2 0 0 1-1 1.7l-7 4a2 2 0 0 1-2 0l-7-4A2 2 0 0 1 3 16V8a2 2 0 0 1 1-1.7l7-4a2 2 0 0 1 2 0l7 4A2 2 0 0 1 21 8z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  bell: '<path d="M18 9a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M10.5 21a2 2 0 0 0 3 0"/>',
  chat: '<path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z"/>',
  shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/>',
  zap: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.6 12.3a1.5 1.5 0 0 0 1.5 1.2h7.7a1.5 1.5 0 0 0 1.5-1.2L20 8H6"/>',
  share: '<path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
  link: '<path d="M9 15l6-6"/><path d="M11 6.5 13.5 4a4 4 0 0 1 5.7 5.7l-2.5 2.5"/><path d="M13 17.5 10.5 20a4 4 0 0 1-5.7-5.7L7.3 12"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-5 3-9 8-9 7 0 8 5 8 9 0 4-3 7-7 7"/><path d="M4 20c2-4 6-6 10-7"/>',
  pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  flame: '<path d="M12 3c1 3-1 4-3 6s-2 4-2 6a6 6 0 0 0 12 0c0-3-1-5-3-7-1 1-2 1-3 1z"/>',
  scale: '<path d="M12 3v18M5 7h14"/><path d="M7 7 5 18a5 5 0 0 0 14 0L17 7"/><path d="M8 21h8"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  trash: '<path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1-2-2z"/><path d="M4 19a2 2 0 0 1 2-2h14"/>',
  check: '<path d="M4 12.5 9 17.5 20 6.5"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 5v6h-6"/>'
};

window.icon = function (name) {
  return '<svg class="bic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (window.ICONS[name] || '') + '</svg>';
};

/* timer button label helper: swaps the leading emoji for a line icon in beta */
window.timerLabel = function (kind, text) {
  if (!window.isBeta()) {
    if (kind === 'clock') return '\u23F1 ' + text;
    if (kind === 'bell') return '\uD83D\uDD0A ' + text;
    return text;
  }
  if (kind === 'clock') return window.icon('clock') + ' ' + text;
  if (kind === 'bell') return window.icon('bell') + ' ' + text;
  return text;
};

(function () {
  function applyEarlyBeta() {
    if (localStorage.getItem('rc_beta_mode') === '1') document.body.classList.add('beta');
  }
  if (document.body) applyEarlyBeta(); else document.addEventListener('DOMContentLoaded', applyEarlyBeta);
})();

(function () {
  var logoTaps = 0, logoTimer = null, navTaps = 0, navTimer = null, armed = false, armTimer = null;

  function resetLogo() { logoTaps = 0; }
  function resetNav() { navTaps = 0; }
  function armBeta() {
    armed = true; logoTaps = 0;
    clearTimeout(armTimer); armTimer = setTimeout(function () { armed = false; }, 8000);
  }
  function fireBeta() {
    if (!armed) return;
    armed = false; navTaps = 0;
    var on = localStorage.getItem('rc_beta_mode') === '1';
    localStorage.setItem('rc_beta_mode', on ? '0' : '1');
    location.reload();
  }
  function initBetaTrigger() {
    var logo = document.querySelector('.header-title');
    var navRecipes = document.getElementById('navRecipes');
    if (logo) logo.addEventListener('click', function () {
      logoTaps++; clearTimeout(logoTimer); logoTimer = setTimeout(resetLogo, 1500);
      if (logoTaps >= 5) armBeta();
    });
    if (navRecipes) navRecipes.addEventListener('click', function () {
      if (!armed) return;
      navTaps++; clearTimeout(navTimer); navTimer = setTimeout(resetNav, 1500);
      if (navTaps >= 5) fireBeta();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initBetaTrigger);
  else initBetaTrigger();
})();

/* swap static emoji icons for line icons when beta is active */
(function () {
  function setIcon(el, name) { if (el) el.innerHTML = window.icon(name); }
  function setFirstIcon(el, name) {
    if (!el) return;
    var nodes = Array.from(el.childNodes);
    var tn = nodes.find(function (n) { return n.nodeType === 3 && n.textContent.replace(/\s/g, ''); });
    if (tn) { var s = document.createElement('span'); s.innerHTML = window.icon(name); tn.replaceWith(s); }
  }
  function applyBetaChrome() {
    if (!window.isBeta()) return;
    setIcon(document.querySelector('#navRecipes .nav-icon'), 'utensils');
    setIcon(document.querySelector('#navFeatured .nav-icon'), 'globe');
    setIcon(document.querySelector('#navPantry .nav-icon'), 'box');
    setIcon(document.querySelector('#navDiscover .nav-icon'), 'compass');
    setIcon(document.querySelector('#navPlanner .nav-icon'), 'calendar');
    setIcon(document.querySelector('#navAdd .nav-icon'), 'plus');
    setFirstIcon(document.getElementById('inboxBtn'), 'bell');
    setFirstIcon(document.querySelector('[onclick="openMessaging(null)"]'), 'chat');
    setFirstIcon(document.querySelector('[onclick="openCollectionsPanel()"]'), 'box');
    setFirstIcon(document.getElementById('shopHeaderBtn'), 'cart');
    setIcon(document.querySelector('.search-icon'), 'search');
    setIcon(document.getElementById('rouletteBtn'), 'shuffle');
    setIcon(document.getElementById('cookTimeToggleBtn'), 'clock');
    setIcon(document.getElementById('quickCookBtn'), 'zap');
    setIcon(document.getElementById('favFilterBtn2'), 'star');
    var back = document.querySelector('.detail-hero-back');
    if (back) back.innerHTML = window.icon('chevronLeft') + '<span>Back</span>';
    setIcon(document.getElementById('converterBtn'), 'scale');
    var actions = document.querySelectorAll('#detailModal .detail-actions-b .detail-action-b-icon');
    var actIcons = [null, 'cart', 'calendar', 'share', 'box', 'link', 'leaf', 'pencil', 'flame'];
    actions.forEach(function (el, i) { if (actIcons[i]) setIcon(el, actIcons[i]); });
    var prev = document.getElementById('prevBtn');
    if (prev) prev.innerHTML = window.icon('chevronLeft') + '<span>Prev</span>';
    var next = document.getElementById('nextBtn');
    if (next) next.innerHTML = '<span>Next</span>' + window.icon('chevronRight');
    var del = document.querySelector('.detail-delete-b');
    if (del) del.innerHTML = window.icon('trash') + '<span>Delete recipe</span>';
    var jspan = document.querySelector('#journalSection span');
    if (jspan) jspan.innerHTML = window.icon('book') + '<span>Cooking Journal</span>';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyBetaChrome);
  else applyBetaChrome();
})();
