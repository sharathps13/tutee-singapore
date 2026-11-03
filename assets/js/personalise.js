/* Tutee Connect landing-page personalisation (the same file on every destination site).
 *
 * Reads the page's own configuration (<script type="application/json" id="tc-personalise">)
 * and three optional campaign parameters (?market=india|uae &level=ug|pg|mba|diploma|phd
 * &interest=career|…), then changes only elements marked data-p-slot, the study-level
 * chips, the order of a few existing sections and FAQs, and hidden attribution fields.
 *
 * Rules (see the personalisation spec):
 *   - the visitor's own chip choice wins, then the campaign link, then the page as published
 *   - parameter text is never written into the page: values are only looked up in allow-lists
 *   - an interest the configuration marks "do_not_use" never changes any slot
 *   - copy is set with textContent; links stay in the static HTML
 *   - state is enums only, in sessionStorage; ?p=off switches everything off
 *
 * Load it as a plain (not deferred) script straight after the hero, so the hero text is
 * final before it is painted. The rest runs at DOMContentLoaded, after the page's own
 * deferred scripts have wired up the chips. */
(function () {
  'use strict';

  var ALLOW = {
    market: ['india', 'uae'],
    level: ['ug', 'pg', 'mba', 'diploma', 'phd'],
    interest: ['career', 'family_during_study', 'family_long_term', 'post_study_work',
      'affordability', 'education_quality', 'lifestyle']
  };
  var ALIAS = { market: { 'in': 'india', ae: 'uae' }, level: { bachelors: 'ug', masters: 'pg' } };
  var KEY = 'tcP';

  var cfgEl = document.getElementById('tc-personalise');
  if (!cfgEl) return;
  var cfg;
  try { cfg = JSON.parse(cfgEl.textContent); } catch (e) { return; }
  if (!cfg || !cfg.enabled) return;

  var qs;
  try { qs = new URLSearchParams(location.search); } catch (e) { return; }
  if ((qs.get('p') || '').toLowerCase() === 'off') return;

  /** A URL value, kept only if it is on this dimension's allow-list and the site supports it. */
  function pick(dim, raw) {
    if (raw == null) return '';
    var v = String(raw).trim().toLowerCase();
    if (!v || v.length > 32) return '';
    v = (ALIAS[dim] && ALIAS[dim][v]) || v;
    var sup = (cfg.supports && cfg.supports[dim]) || ALLOW[dim];
    return ALLOW[dim].indexOf(v) >= 0 && sup.indexOf(v) >= 0 ? v : '';
  }
  function load() {
    try { var s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (s && s.campaign) return s; } catch (e) { /* blocked or corrupt */ }
    return null;
  }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* storage blocked: this view still works */ } }

  var url = { market: pick('market', qs.get('market')), level: pick('level', qs.get('level')), interest: pick('interest', qs.get('interest')) };
  var sig = url.market + '|' + url.level + '|' + url.interest;
  var st = load();
  // A landing with valid parameters starts (or replaces) the campaign and clears manual choices.
  if (sig !== '||' && (!st || st.sig !== sig)) st = { sig: sig, campaign: url, manual: {} };
  if (!st) st = { sig: '||', campaign: {}, manual: {} };
  save();

  /** What the page shows now. A manual choice of "none" ('') beats the campaign level. */
  function eff() {
    var m = st.manual || {}, c = st.campaign || {};
    return {
      market: c.market || '',
      level: Object.prototype.hasOwnProperty.call(m, 'level') ? m.level : (c.level || ''),
      interest: c.interest || ''
    };
  }
  function banned(interest) { return !!interest && cfg.verdicts && cfg.verdicts[interest] === 'do_not_use'; }

  /** Most specific entry first: level+interest, interest, level, market. */
  function entry(table, e) {
    if (!table) return null;
    var keys = [];
    if (e.level && e.interest) keys.push('level.' + e.level + '+interest.' + e.interest);
    if (e.interest) keys.push('interest.' + e.interest);
    if (e.level) keys.push('level.' + e.level);
    if (e.market) keys.push('market.' + e.market);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i], x = table[k];
      if (!x) continue;
      if (k.indexOf('interest.') >= 0 && banned(e.interest)) continue;
      if (x.useDefault) return null;
      if (!x.src || typeof x.text !== 'string') continue;
      if (x.fact !== false && !x.note) continue;     // a fact without its disclaimer is never shown
      return x;
    }
    return null;
  }

  /* ---------- slots: text set before the hero is painted ---------- */
  var orig = {};
  function slots() { return document.querySelectorAll('[data-p-slot]'); }
  function applySlots() {
    var e = eff();
    Array.prototype.forEach.call(slots(), function (el) {
      var name = el.getAttribute('data-p-slot');
      if (!(name in orig)) orig[name] = el.textContent;
      var x = entry(cfg.slots && cfg.slots[name], e);
      var text = x ? x.text : orig[name];
      if (el.textContent !== text) el.textContent = text;
      var note = document.querySelector('[data-p-note="' + name + '"]');
      if (note) {
        note.textContent = x && x.note ? x.note : '';
        note.hidden = !(x && x.note);
      }
    });
  }

  /* ---------- study-level chips (synchronous part: pressed state only) ---------- */
  var chip = cfg.levelChip || {};
  function chips() { return chip.selector ? document.querySelectorAll(chip.selector) : []; }
  function chipFor(level) {
    var want = level && chip.map && chip.map[level];
    var found = null;
    Array.prototype.forEach.call(chips(), function (b) { if (want && b.getAttribute(chip.attr) === want) found = b; });
    return found;
  }
  function levelOf(btn) {
    var v = btn.getAttribute(chip.attr);
    for (var k in chip.map) if (Object.prototype.hasOwnProperty.call(chip.map, k) && chip.map[k] === v) return k;
    return '';
  }
  function pressChip(level) {
    var b = chipFor(level);
    Array.prototype.forEach.call(chips(), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
  }

  /* ---------- attribution: hidden form fields and analytics parameters ---------- */
  function attr() {
    var c = st.campaign || {}, e = eff(), m = st.manual || {};
    return {
      campaign_market: c.market || '', campaign_level: c.level || '', campaign_interest: c.interest || '',
      selected_level: Object.prototype.hasOwnProperty.call(m, 'level') ? (m.level || 'none') : '',
      effective_level: e.level, effective_interest: banned(e.interest) ? '' : e.interest
    };
  }
  function fillFields() {
    var a = attr();
    for (var k in a) {
      if (!Object.prototype.hasOwnProperty.call(a, k)) continue;
      Array.prototype.forEach.call(document.querySelectorAll('input[name="' + k + '"]'), function (i) { i.value = a[k]; });
    }
  }
  function track(name, params) { try { if (window.tcTrack) window.tcTrack(name, params); } catch (e) { /* never break the page */ } }

  /* ---------- order: FAQs, sections, small groups (after load) ---------- */
  function ids(table, e) {
    var out = [], keys = ['market.' + e.market, 'interest.' + e.interest, 'level.' + e.level];
    // Reordering only surfaces existing, sourced content, so a "do_not_use" interest may still reorder.
    keys.forEach(function (k) {
      (table && table[k] || []).forEach(function (id) { if (out.indexOf(id) < 0) out.push(id); });
    });
    return out;
  }
  var faqOrig = null;
  function orderFaq() {
    var list = cfg.faq && document.querySelector(cfg.faq.list);
    if (!list) return;
    var items = Array.prototype.slice.call(list.querySelectorAll('[data-faq-id]'));
    if (!faqOrig) faqOrig = items.slice();
    var r = list.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;          // never move what the visitor is reading
    var first = ids(cfg.faq.first, eff()).slice(0, cfg.faq.max || 3);
    var lead = first.map(function (id) { return list.querySelector('[data-faq-id="' + id + '"]'); }).filter(Boolean);
    faqOrig.forEach(function (it) { if (lead.indexOf(it) < 0) lead.push(it); });
    lead.forEach(function (it) { list.appendChild(it); });
    if (first.length && lead[0] && !list.querySelector('[open]')) lead[0].open = true;
  }
  function settled() { return !!location.hash || window.scrollY > 40; }  // the visitor is already somewhere on the page
  function promote() {
    var e = eff();
    (cfg.promote && cfg.promote['interest.' + e.interest] || []).forEach(function (p) {
      var el = document.querySelector(p.move), before = document.querySelector(p.before);
      if (el && before && el !== before && before.parentNode) before.parentNode.insertBefore(el, before);
    });
    (cfg.moveFirst && cfg.moveFirst['market.' + e.market] || []).forEach(function (p) {
      var el = document.querySelector(p.move);
      if (el && el.parentNode) el.parentNode.insertBefore(el, el.parentNode.firstChild);
    });
  }

  /* ---------- run ---------- */
  applySlots();
  pressChip(eff().level);

  var engineClick = false;
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && chip.selector && ev.target.closest(chip.selector);
    if (!b || engineClick) return;
    var before = eff().level, on = b.getAttribute('aria-pressed') !== 'true';
    st.manual = st.manual || {};
    st.manual.level = on ? levelOf(b) : '';
    save();
    setTimeout(function () { applySlots(); fillFields(); orderFaq(); }, 0);
    track('level_select', { from_level: before, to_level: st.manual.level || 'none' });
  }, true);

  function ready() {
    // Let the page's own chip handler update the pass, the CTA and the form field.
    var lv = eff().level, b = chipFor(lv);
    if (b) {
      b.setAttribute('aria-pressed', 'false');
      engineClick = true;
      try { b.click(); } finally { engineClick = false; }
    }
    applySlots();
    fillFields();
    // Moving sections and FAQs is below the fold, so it waits for the main thread to be free.
    var later = window.requestIdleCallback || function (fn) { return setTimeout(fn, 1); };
    later(function () { if (!settled()) { promote(); orderFaq(); } }, { timeout: 1500 });
    var e = eff();
    if (e.market || e.level || e.interest) {
      var a = attr();
      track('personalisation_applied', {
        p_source: Object.prototype.hasOwnProperty.call(st.manual || {}, 'level') ? 'manual' : 'campaign',
        campaign_market: a.campaign_market, campaign_level: a.campaign_level, campaign_interest: a.campaign_interest,
        effective_level: a.effective_level, effective_interest: a.effective_interest
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();

  window.tcP = { attr: attr, state: function () { return JSON.parse(JSON.stringify(st)); } };
})();
