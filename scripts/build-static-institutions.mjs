// Writes the institutions page's lists into institutions.html as plain HTML, so the
// page lists all 126 institutions without running any script (search engines,
// link previews, very slow phones).
//
//   node scripts/build-static-institutions.mjs
//
// Run it after changing the data block (<script id="data"> in institutions.html,
// still the single source of truth) or the card markup in assets/js/sg-institutions.js.
//
// How: it runs assets/js/sg-institutions.js itself against a stand-in for the
// page, captures the HTML the script writes into #jump, #feat, #ladder, #tabs and
// #list (every group, every institution), and puts that HTML between the
// <!--static--> ... <!--/static--> markers inside those elements. In the browser
// the script then replaces each one with the same markup, so nothing flashes or
// moves. #list keeps all 118 non-ranked institutions, grouped as in the tabs; the
// script narrows it to the first group as soon as it runs.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('..', import.meta.url));
const PAGE = root + 'institutions.html';
const SCRIPT = root + 'assets/js/sg-institutions.js';
const IDS = ['jump', 'feat', 'ladder', 'tabs', 'list'];

let html = readFileSync(PAGE, 'utf8');
const data = html.match(/<script type="application\/json" id="data">([\s\S]*?)<\/script>/)[1];

// ---- a page stand-in: every element, property and call is a harmless stub, except
// the ids we read back, whose innerHTML and click listeners are recorded
const handler = {
  get(t, p) {
    if (p in t) return t[p];
    if (p === Symbol.toPrimitive) return () => '';
    if (typeof p === 'symbol') return undefined;
    return (t[p] = stub());
  },
  apply() { return stub(); },
  construct() { return stub(); },
};
function stub(own = {}) { const f = function () {}; Object.assign(f, own); return new Proxy(f, handler); }

const els = {};
function el(id) {
  if (els[id]) return els[id];
  const clicks = [];
  const own = { id, innerHTML: '', hidden: false, textContent: id === 'data' ? data : '',
    children: [], dataset: {}, value: '', clicks,
    addEventListener(type, fn) { if (type === 'click') clicks.push(fn); } };
  return (els[id] = stub(own));
}
const document = stub({
  getElementById: el,
  querySelector: () => stub({ classList: stub(), style: stub() }),
  querySelectorAll: () => [],
  createElement: () => stub({ classList: stub(), style: stub() }),
  addEventListener() {},
  documentElement: stub(),
  body: stub({ appendChild() {} }),
});
const ctx = {
  document, window: null, innerWidth: 1280, innerHeight: 900, JSON, Math, String, Array, Object,
  setTimeout: () => 0, clearTimeout() {}, addEventListener() {},
  matchMedia: () => ({ matches: false, addEventListener() {} }),
  localStorage: { getItem: () => null, setItem() {} },
  requestAnimationFrame: () => 0, location: { search: '', hash: '', pathname: '/institutions' }, history: stub(),
};
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(readFileSync(SCRIPT, 'utf8'), ctx, { filename: 'sg-institutions.js' });

const out = {};
for (const id of ['jump', 'feat', 'ladder', 'tabs']) out[id] = els[id].innerHTML;

// #list: the script shows one group at a time, a page at a time. Select each group
// (the tab click), then "Show all" (the more button), and keep what it writes.
const tabTypes = [...out.tabs.matchAll(/data-t="([^"]+)"/g)].map((m) => m[1]);
const tabClick = els.tabs.clicks[0];
const moreClick = els.more.clicks[0];
out.list = tabTypes.map((t) => {
  tabClick({ target: { closest: () => ({ dataset: { t } }) } });
  moreClick({});
  return els.list.innerHTML;
}).join('');

const count = (out.list.match(/<li>/g) || []).length + (out.feat.match(/<article/g) || []).length
  + (out.ladder.match(/<article/g) || []).length;
const total = JSON.parse(data).length;
if (count !== total) throw new Error(`static lists hold ${count} institutions, the data has ${total}`);

// ---- write each between its markers
for (const id of IDS) {
  const re = new RegExp(`(id="${id}"[^>]*>)(?:<!--static-->[\\s\\S]*?<!--/static-->)?`);
  if (!re.test(html)) throw new Error(`#${id} not found in institutions.html`);
  html = html.replace(re, (_, open) => `${open}<!--static-->${out[id]}<!--/static-->`);
}
writeFileSync(PAGE, html);
console.log(`institutions.html: ${count} institutions written as static HTML (${tabTypes.length} groups in #list)`);
