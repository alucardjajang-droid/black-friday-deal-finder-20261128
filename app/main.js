// main.js — Deal Lantern behaviour: search, filters, sort, detail view, theme.
import { DEALS, CATEGORIES, STORES, discountOf } from './data.js';
import { cardHtml, detailHtml, statsHtml } from './views.js';

const listEl = document.getElementById('dealList');
const detailEl = document.getElementById('detailView');
const countEl = document.getElementById('resultCount');
const statsEl = document.getElementById('stats');
const searchBox = document.getElementById('searchBox');
const categoryFilter = document.getElementById('categoryFilter');
const storeFilter = document.getElementById('storeFilter');
const discountFilter = document.getElementById('discountFilter');
const sortSelect = document.getElementById('sortSelect');
const themeToggle = document.getElementById('themeToggle');

function fillSelect(select, label, values) {
  select.innerHTML = `<option value="">${label}</option>` + values.map((v) => `<option value="${v}">${v}</option>`).join('');
}

fillSelect(categoryFilter, 'All categories', CATEGORIES);
fillSelect(storeFilter, 'All stores', STORES);

function currentDeals() {
  const q = searchBox.value.trim().toLowerCase();
  const cat = categoryFilter.value;
  const store = storeFilter.value;
  const minOff = Number(discountFilter.value);
  let out = DEALS.filter((d) => {
    if (q && !(d.product.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))) return false;
    if (cat && d.category !== cat) return false;
    if (store && d.store !== store) return false;
    if (minOff && discountOf(d) < minOff) return false;
    return true;
  });
  const sort = sortSelect.value;
  const by = {
    discount: (a, b) => discountOf(b) - discountOf(a),
    saving: (a, b) => (b.usual - b.sale) - (a.usual - a.sale),
    'price-asc': (a, b) => a.sale - b.sale,
    'price-desc': (a, b) => b.sale - a.sale,
    newlow: (a, b) => (a.signal === 'new low' ? 0 : 1) - (b.signal === 'new low' ? 0 : 1) || discountOf(b) - discountOf(a),
  };
  return out.sort(by[sort] || by.discount);
}

function renderList() {
  const deals = currentDeals();
  countEl.textContent = deals.length === DEALS.length
    ? `Showing all ${deals.length} deals`
    : `Showing ${deals.length} of ${DEALS.length} deals`;
  listEl.innerHTML = deals.length
    ? deals.map(cardHtml).join('')
    : '<p class="empty">No deals match those filters. Try clearing the search or choosing a lower discount.</p>';
}

function showDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    detailEl.hidden = true;
    return;
  }
  detailEl.innerHTML = detailHtml(deal);
  detailEl.hidden = false;
  detailEl.scrollIntoView({ behavior: 'auto', block: 'start' });
  const back = document.getElementById('backBtn');
  if (back) back.addEventListener('click', () => { location.hash = '#/'; });
}

function route() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/deal/')) {
    showDetail(decodeURIComponent(hash.slice(7)));
  } else {
    detailEl.hidden = true;
    detailEl.innerHTML = '';
  }
  renderList();
}

listEl.addEventListener('click', (e) => {
  const link = e.target.closest('a.store-link');
  if (link) return; // let the store link open normally
  const card = e.target.closest('.card');
  if (card) location.hash = '#/deal/' + encodeURIComponent(card.dataset.id);
});
listEl.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const card = e.target.closest('.card');
  if (card) location.hash = '#/deal/' + encodeURIComponent(card.dataset.id);
});

for (const el of [searchBox, categoryFilter, storeFilter, discountFilter, sortSelect]) {
  el.addEventListener('input', renderList);
  el.addEventListener('change', renderList);
}

themeToggle.addEventListener('click', () => {
  const root = document.documentElement;
  const dark = root.getAttribute('data-theme') === 'dark';
  root.setAttribute('data-theme', dark ? '' : 'dark');
  themeToggle.textContent = dark ? 'Dark mode' : 'Light mode';
});

statsEl.innerHTML = statsHtml(DEALS);
window.addEventListener('hashchange', route);
route();
