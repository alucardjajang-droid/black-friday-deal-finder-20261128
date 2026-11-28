// views.js — rendering for Deal Lantern. One job: turn deals into HTML.
import { discountOf, savingOf } from './data.js';

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

export function signalLabel(signal) {
  if (signal === 'new low') return 'NEW LOW';
  if (signal === 'strong') return 'STRONG';
  return 'ROUTINE';
}

export function cardHtml(deal) {
  const off = discountOf(deal);
  const save = savingOf(deal);
  return `<article class="card" data-id="${deal.id}" tabindex="0" role="button" aria-label="View ${deal.product}">
    <div class="card-top"><span class="store">${deal.store}</span><span class="category">${deal.category}</span></div>
    <h3>${deal.product}</h3>
    <div class="price-row"><span class="sale">${money(deal.sale)}</span><span class="usual">${money(deal.usual)}</span><span class="off">${off}% off</span></div>
    <p class="save">You save ${money(save)}</p>
    <p><span class="badge ${deal.signal === 'new low' ? 'new-low' : deal.signal}">${signalLabel(deal.signal)}</span></p>
    <p class="evidence">${deal.evidence}</p>
    <p class="checked">Checked ${deal.checked} · Source: ${deal.source}</p>
    <a class="store-link" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} →</a>
  </article>`;
}

export function detailHtml(deal) {
  const off = discountOf(deal);
  const save = savingOf(deal);
  return `<button class="back" type="button" id="backBtn">← Back to all deals</button>
  <h2>${deal.product}</h2>
  <p><span class="badge ${deal.signal === 'new low' ? 'new-low' : deal.signal}">${signalLabel(deal.signal)}</span> <span class="off">${off}% off</span></p>
  <dl>
    <dt>Store</dt><dd>${deal.store}</dd>
    <dt>Category</dt><dd>${deal.category}</dd>
    <dt>Sale price</dt><dd><strong>${money(deal.sale)}</strong></dd>
    <dt>Usual price</dt><dd>${money(deal.usual)}</dd>
    <dt>You save</dt><dd>${money(save)} (${off}%)</dd>
    <dt>Verdict</dt><dd>${deal.evidence}</dd>
    <dt>About it</dt><dd>${deal.note}</dd>
    <dt>Price checked</dt><dd>${deal.checked} (28 Nov 2026, UTC)</dd>
    <dt>Source</dt><dd>${deal.source} — a deals source naming ${deal.store}</dd>
  </dl>
  <p><a class="store-link" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} →</a></p>`;
}

export function statsHtml(deals) {
  const total = deals.length;
  const avg = total ? Math.round(deals.reduce((s, d) => s + discountOf(d), 0) / total) : 0;
  const saved = deals.reduce((s, d) => s + savingOf(d), 0);
  const lows = deals.filter((d) => d.signal === 'new low').length;
  return `<div class="stat"><b>${total}</b><span>verified deals</span></div>
  <div class="stat"><b>${avg}%</b><span>average discount</span></div>
  <div class="stat"><b>$${Math.round(saved).toLocaleString('en-US')}</b><span>total savings if you bought one of each</span></div>
  <div class="stat"><b>${lows}</b><span>new lows</span></div>`;
}
