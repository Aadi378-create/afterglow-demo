import {renderCatalogIllustration} from './catalog-art.js';
import {demo} from './demo.js';

const items = [...demo, ...[
  ['Wireless Headphones', 899], ['USB Cable', 149], ['Pocket Calculator', 249],
  ['Mini Speaker', 459], ['Power Bank', 999]
].map(([name, price]) => ({name, pricePaise: price * 100}))];
const bag = new Map();
const find = selector => document.querySelector(selector);
const money = n => new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',minimumFractionDigits:0}).format(n/100);

function change(item, delta) {
  const count = (bag.get(item) || 0) + delta;
  if (count > 0) bag.set(item, count);
  else bag.delete(item);
  const list = find('section');
  const removeButtons = [...list.querySelectorAll('button')];
  const focusedIndex = removeButtons.indexOf(document.activeElement);
  list.replaceChildren();
  let total = 0, quantity = 0;
  for (const [product, qty] of bag) {
    const row = document.createElement('footer');
    const remove = document.createElement('button');
    remove.textContent = 'Remove one';
    remove.setAttribute('aria-label','Remove one ' + product.name);
    remove.onclick = () => change(product, -1);
    row.append(product.name + ' × ' + qty, remove);
    list.append(row);
    quantity += qty;
    total += qty * product.pricePaise;
  }
  if (focusedIndex !== -1) {
    const next = list.querySelectorAll('button');
    (next[Math.min(focusedIndex, next.length - 1)] ?? find('#close')).focus();
  }
  find('#open').textContent = 'Bag (' + quantity + ')';
  find('output').textContent = quantity ? 'Subtotal ' + money(total) : 'Your bag is empty.';
}

function render() {
  const catalog = find('main');
  catalog.replaceChildren();
  const query = find('input').value.toLowerCase().trim();
  for (const item of items) {
    if (!item.name.toLowerCase().includes(query) || item.pricePaise > Number(find('select').value)*100) continue;
    const card = document.createElement('article');
    card.innerHTML = '<div></div><h2></h2><div><strong></strong><button>Add to bag</button></div>';
    renderCatalogIllustration(card.firstElementChild, item);
    card.querySelector('h2').textContent = item.name;
    card.querySelector('strong').textContent = money(item.pricePaise);
    card.querySelector('button').onclick = () => change(item, 1);
    catalog.append(card);
  }
  if (!catalog.children.length) catalog.textContent = 'No matches. Try another search or price range.';
}
find('form').onsubmit = event => event.preventDefault();
find('input').oninput = find('select').onchange = render;
find('#open').onclick = () => find('dialog').showModal();
find('#close').onclick = () => find('dialog').close();
find('output').textContent = 'Your bag is empty.';
render();
