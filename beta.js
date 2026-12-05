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
  heart: '<path d="M12 20s-7.5-4.4-9.2-9.2C1.5 7.2 4.1 4 7.2 4c2 0 3.5 1 4.8 2.6C13.3 5 14.8 4 16.8 4c3.1 0 5.7 3.2 4.4 6.8C19.5 15.6 12 20 12 20z"/>',
  message: '<path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
  shield: '<path d="M12 3l7 3v5c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z"/>',
  camera: '<path d="M4 8h3l2-2h6l2 2h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.3-1 .8-1 1.7"/><path d="M12 17h.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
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

/* ═══ BETA: DISCOVER + COMMUNITY chrome (emoji → line icons, sentence-case labels) ═══ */
(function () {
  function stripEmojiPrefix(text) {
    return (text || '').replace(/^(?:[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]|\s)+/u, '').trim();
  }

  function setIcon(el, name, color) {
    if (!el) return;
    el.innerHTML = window.icon(name);
    if (color) el.style.color = color;
  }

  function replacePrefixEmoji(el, name) {
    if (!el) return;
    var first = el.firstChild;
    if (first && first.nodeType === 3) first.nodeValue = first.nodeValue.replace(/^\s*\S+[\s\uFE0F\u200D]*/, '');
    var s = document.createElement('span');
    s.innerHTML = window.icon(name);
    s.style.marginRight = '5px';
    el.insertBefore(s, el.firstChild);
  }

  function sentenceCaseLabel(el) {
    if (!el) return;
    el.style.textTransform = 'none';
    el.style.letterSpacing = '0';
    el.style.fontWeight = '600';
    el.style.color = 'var(--text-faint)';
  }

  function applyBetaDiscoverCommunity() {
    if (!window.isBeta()) return;

    // Discover header
    var dt = document.getElementById('discoverTitle');
    if (dt) { dt.style.fontWeight = '600'; dt.style.letterSpacing = '0'; dt.innerHTML = window.icon('search') + ' Discover recipes'; }

    // Seasonal ingredients label
    var sl = document.getElementById('seasonalIngredientsLabel');
    if (sl) { sentenceCaseLabel(sl); sl.innerHTML = window.icon('leaf') + ' In season now'; }

    // Meal box icon
    setIcon(document.getElementById('mealBoxIcon'), 'box', 'var(--accent)');

    // Quick browse label + quiet text tiles (no emoji)
    sentenceCaseLabel(document.getElementById('quickBrowseLabel'));
    var qbtns = document.querySelectorAll('#discoverContent button[onclick^="showDiscoverQuickPicks"]');
    qbtns.forEach(function (b) {
      var emojiSpan = b.querySelector('span');
      if (emojiSpan) emojiSpan.remove();
      b.style.background = 'var(--surface)';
      b.style.border = '1px solid var(--glass-border)';
      b.style.borderRadius = 'var(--radius-sm)';
      b.style.color = 'var(--text-dim)';
      b.style.fontWeight = '500';
      b.style.fontSize = '0.82em';
      b.style.padding = '13px 8px';
      var label = b.querySelector('span');
      if (label) label.style.fontWeight = '500';
    });

    // Community header
    var ct = document.getElementById('communityTitle');
    if (ct) { ct.style.fontWeight = '600'; ct.style.letterSpacing = '0'; ct.innerHTML = window.icon('users') + ' Community'; }

    var chatBtn = document.querySelector('#featuredContent button[onclick="openChat()"]');
    if (chatBtn) replacePrefixEmoji(chatBtn, 'chat');
    var postersBtn = document.getElementById('communityApprovedBtn');
    if (postersBtn) replacePrefixEmoji(postersBtn, 'users');
    var adminBtn = document.getElementById('communityAdminBtn');
    if (adminBtn) replacePrefixEmoji(adminBtn, 'shield');

    // Filter + sort chips: strip emoji
    document.querySelectorAll('#featuredContent .sort-chip').forEach(function (c) {
      c.textContent = stripEmojiPrefix(c.textContent);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyBetaDiscoverCommunity);
  else applyBetaDiscoverCommunity();
})();

/* ═══ BETA: PANTRY + PLANNER chrome ═══ */
(function () {
  function stripEmojiPrefix(text) {
    return (text || '').replace(/^(?:[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]|\s)+/u, '').trim();
  }
  function setIcon(el, name, color) {
    if (!el) return;
    el.innerHTML = window.icon(name);
    if (color) el.style.color = color;
  }
  function replacePrefixEmoji(el, name) {
    if (!el) return;
    var first = el.firstChild;
    if (first && first.nodeType === 3) first.nodeValue = first.nodeValue.replace(/^\s*\S+[\s\uFE0F\u200D]*/, '');
    var s = document.createElement('span');
    s.innerHTML = window.icon(name);
    s.style.marginRight = '5px';
    el.insertBefore(s, el.firstChild);
  }
  function stripElEmoji(el) {
    if (!el) return;
    var first = el.firstChild;
    if (first && first.nodeType === 3) first.nodeValue = stripEmojiPrefix(first.nodeValue);
  }
  function sentenceCaseLabel(el) {
    if (!el) return;
    el.style.textTransform = 'none';
    el.style.letterSpacing = '0';
    el.style.fontWeight = '600';
    el.style.color = 'var(--text-faint)';
  }

  function applyBetaPantryPlanner() {
    if (!window.isBeta()) return;

    stripElEmoji(document.getElementById('pantryTabPersonal'));

    var online = document.getElementById('pantryOnlineLabel');
    if (online) { sentenceCaseLabel(online); online.innerHTML = window.icon('globe') + ' Recipes online'; }
    var cb = document.getElementById('pantryCookbookLabel');
    if (cb) { sentenceCaseLabel(cb); cb.innerHTML = window.icon('book') + ' From your cookbook'; }

    replacePrefixEmoji(document.querySelector('#pantryContent button[onclick="openPantryInvite()"]'), 'users');
    replacePrefixEmoji(document.querySelector('#pantryContent button[onclick="openPantryRename()"]'), 'pencil');
    stripElEmoji(document.querySelector('#pantryContent button[onclick="openPantryLeave()"]'));

    var pt = document.getElementById('plannerTitle');
    if (pt) { pt.style.fontWeight = '600'; pt.style.letterSpacing = '0'; pt.innerHTML = window.icon('calendar') + ' Meal planner'; }
    var ps = document.getElementById('plannerSummaryLabel');
    if (ps) { sentenceCaseLabel(ps); ps.textContent = 'Week summary'; }

    replacePrefixEmoji(document.querySelector('#plannerContent button[onclick="openMealPrepPanel()"]'), 'box');
    stripElEmoji(document.querySelector('#plannerContent button[onclick="openLeftoversPanel()"]'));
    replacePrefixEmoji(document.querySelector('#plannerContent button[onclick="openPlannerTemplates()"]'), 'book');
    var sh = document.querySelector('#plannerContent button[onclick="shufflePlanner()"]');
    if (sh) setIcon(sh, 'shuffle', 'var(--text-dim)');

    replacePrefixEmoji(document.querySelector('#plannerContent button[onclick="addPlannerShopAll()"]'), 'cart');
    replacePrefixEmoji(document.querySelector('#plannerContent button[onclick="exportMealPlanText()"]'), 'share');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyBetaPantryPlanner);
  else applyBetaPantryPlanner();
})();

/* ═══ BETA: PROFILE + ADD MODAL + COMMUNITY MESSAGES ═══ */
(function () {
  function setIcon(el, name, color) {
    if (!el) return;
    el.innerHTML = window.icon(name);
    if (color) el.style.color = color;
  }
  function replacePrefixEmoji(el, name) {
    if (!el) return;
    var first = el.firstChild;
    if (first && first.nodeType === 3) first.nodeValue = first.nodeValue.replace(/^\s*\S+[\s\uFE0F\u200D]*/, '');
    var s = document.createElement('span');
    s.innerHTML = window.icon(name);
    s.style.marginRight = '5px';
    el.insertBefore(s, el.firstChild);
  }
  function sentenceCaseLabel(el) {
    if (!el) return;
    el.style.textTransform = 'none';
    el.style.letterSpacing = '0';
    el.style.fontWeight = '600';
    el.style.color = 'var(--text-faint)';
  }
  function restyleAddCard(card, iconName, titleText) {
    if (!card) return;
    card.style.background = 'var(--surface)';
    card.style.border = '1px solid var(--glass-border)';
    var iconDiv = card.firstElementChild;
    if (iconDiv) { iconDiv.innerHTML = window.icon(iconName); iconDiv.style.color = 'var(--accent)'; }
    var title = card.children[1] && card.children[1].children[0];
    if (title) { title.textContent = titleText; title.style.color = 'var(--text)'; title.style.fontWeight = '600'; }
    var chevron = card.children[2];
    if (chevron) chevron.style.color = 'var(--text-faint)';
  }

  function applyBetaProfileAdd() {
    if (!window.isBeta()) return;

    // Profile header icon buttons
    setIcon(document.querySelector('#profileModal .icon-btn[title="App Tour"]'), 'help');
    setIcon(document.querySelector('#profileModal .icon-btn[title="Settings"]'), 'gear');
    setIcon(document.querySelector('#profileModal #adminPanelBtnWrap .icon-btn'), 'shield', 'var(--red)');

    // Profile action buttons (Nutrition, Streaks, Stats, Showcase, Achievements)
    var actIcons = ['leaf', 'flame', 'clock', 'globe', 'star'];
    var actionBtns = document.querySelectorAll('#profileModal .detail-action-b-icon');
    actionBtns.forEach(function (el, i) { if (actIcons[i]) setIcon(el, actIcons[i]); });

    // Edit Profile button
    replacePrefixEmoji(document.querySelector('#profileModal button[onclick="openEditProfileModal()"]'), 'pencil');

    // Notifications title
    var notifTitle = document.querySelector('#profileModal .profile-section-title');
    if (notifTitle) { notifTitle.style.textTransform = 'none'; notifTitle.style.letterSpacing = '0'; notifTitle.innerHTML = window.icon('bell') + ' Notifications'; }

    // Section labels
    var fl = document.getElementById('profileFollowingLabel');
    if (fl) { sentenceCaseLabel(fl); fl.textContent = 'Following'; }
    var al = document.getElementById('profileActivityLabel');
    if (al) { sentenceCaseLabel(al); al.textContent = 'Friends activity'; }

    // Add modal title
    var addTitle = document.querySelector('#syncModal .modal-header h2');
    if (addTitle) { addTitle.textContent = 'Add recipe'; addTitle.style.fontFamily = 'var(--font-display)'; }

    // Add mode cards
    restyleAddCard(document.querySelector('#syncModal [onclick="switchSyncTab(\'scan\')"]'), 'camera', 'Scan a recipe');
    restyleAddCard(document.querySelector('#syncModal [onclick="switchSyncTab(\'manual\')"]'), 'pencil', 'Create manually');
    restyleAddCard(document.querySelector('#syncModal [onclick="switchSyncTab(\'url\')"]'), 'link', 'Import from URL');

    // Manual add photo button
    replacePrefixEmoji(document.querySelector('#syncModal button[onclick*="manualPhotoInput"]'), 'camera');

    // Community Messages button (person-to-person DMs)
    replacePrefixEmoji(document.querySelector('#featuredContent button[onclick="openMessaging(null)"]'), 'mail');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyBetaProfileAdd);
  else applyBetaProfileAdd();
})();

/* ═══ BETA: SETTINGS + ADMIN MODALS ═══ */
(function () {
  function stripEmojiPrefix(text) {
    return (text || '').replace(/^(?:[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]|\s)+/u, '').trim();
  }
  function replacePrefixEmoji(el, name) {
    if (!el) return;
    var first = el.firstChild;
    if (first && first.nodeType === 3) first.nodeValue = first.nodeValue.replace(/^\s*\S+[\s\uFE0F\u200D]*/, '');
    var s = document.createElement('span');
    s.innerHTML = window.icon(name);
    s.style.marginRight = '5px';
    el.insertBefore(s, el.firstChild);
  }
  function stripEl(el) {
    if (!el) return;
    var first = el.firstChild;
    if (first && first.nodeType === 3) first.nodeValue = stripEmojiPrefix(first.nodeValue);
  }
  function stripLastTextEmoji(el) {
    if (!el) return;
    for (var n = el.childNodes.length - 1; n >= 0; n--) {
      var node = el.childNodes[n];
      if (node.nodeType === 3) { node.nodeValue = stripEmojiPrefix(node.nodeValue); break; }
    }
  }
  function sentenceTitle(el) {
    if (!el) return;
    stripEl(el);
    el.style.textTransform = 'none';
    el.style.letterSpacing = '0';
    el.style.fontWeight = '600';
  }

  function applyBetaSettingsAdmin() {
    if (!window.isBeta()) return;

    // Modal headers
    var sh = document.querySelector('#settingsModal .modal-header h2');
    if (sh) sh.innerHTML = window.icon('gear') + ' Settings';
    var ah = document.querySelector('#adminModal .modal-header h2');
    if (ah) { ah.innerHTML = window.icon('shield') + ' Admin'; ah.style.color = 'var(--red)'; }

    // Section titles (strip emoji + sentence-case)
    document.querySelectorAll('#settingsModal .settings-section-title, #adminModal .admin-section-title').forEach(sentenceTitle);

    // Go Pro label (star icon) + remaining settings row labels (strip)
    replacePrefixEmoji(document.getElementById('settingsProLabel'), 'star');
    document.querySelectorAll('#settingsModal .settings-row-label').forEach(function (l) { if (l.id !== 'settingsProLabel') stripEl(l); });

    // Theme select options
    document.querySelectorAll('#settingTheme option').forEach(function (o) { o.textContent = stripEmojiPrefix(o.textContent); });

    // Allergy filter label + checkboxes
    document.querySelectorAll('#allergyCheckboxes label').forEach(stripLastTextEmoji);

    // Account security
    stripEl(document.querySelector('#accountSecurityBanner > div'));
    replacePrefixEmoji(document.querySelector('#accountSecurityBanner button[onclick="openSecureAccountSheet()"]'), 'shield');
    replacePrefixEmoji(document.getElementById('settingsChangePasswordBtn'), 'lock');
    replacePrefixEmoji(document.getElementById('settingsChangeEmailBtn'), 'mail');
    stripEl(document.querySelector('#deletionStatusWrap > div'));
    stripEl(document.querySelector('#deletionStatusWrap button[onclick="cancelDeletionFromSettings()"]'));

    // Admin: timer tone buttons
    document.querySelectorAll('#adminModal .admin-tone-btn > div:first-child').forEach(stripEl);

    // Admin action buttons
    replacePrefixEmoji(document.querySelector('#adminModal button[onclick="previewCurrentTone()"]'), 'bell');
    stripEl(document.querySelector('#adminModal button[onclick="saveAdminTone()"]'));
    stripEl(document.querySelector('#adminModal button[onclick="publishBroadcast()"]'));
    replacePrefixEmoji(document.querySelector('#adminModal button[onclick="clearBroadcast()"]'), 'trash');
    stripEl(document.querySelector('#adminModal button[onclick="saveAppSettings()"]'));
    stripEl(document.querySelector('#adminModal button[onclick="exportUsersCSV()"]'));
    replacePrefixEmoji(document.querySelector('#adminModal button[onclick="adminCleanupOrphanedRecipes()"]'), 'trash');
    stripEl(document.querySelector('#adminModal button[onclick="adminCleanupOldNotifications()"]'));
    stripEl(document.querySelector('#adminModal button[onclick="adminClearCache()"]'));

    // Achievement unlocker buttons
    document.querySelectorAll('#adminAchievementUnlockerSection .btn-secondary').forEach(stripEl);
    replacePrefixEmoji(document.querySelector('#adminModal button[onclick="adminResetAllAchievements()"]'), 'trash');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyBetaSettingsAdmin);
  else applyBetaSettingsAdmin();
})();
