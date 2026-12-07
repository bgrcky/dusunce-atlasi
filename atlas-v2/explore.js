const visualCategories = ['Görsel sanatlar', 'Mimari', 'Müzik'];

function add(parent, tag, text) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  parent.append(element);
  return element;
}

function button(parent, label, action) {
  const control = add(parent, 'button', label);
  control.type = 'button';
  control.addEventListener('click', action);
  return control;
}

function options(parent, label, choices, change) {
  const field = add(parent, 'label');
  add(field, 'span', label);
  const select = add(field, 'select');
  for (const [value, title] of choices) add(select, 'option', title).value = value;
  select.addEventListener('change', () => change(select.value));
}

function mapCard(record) {
  const title = record.category === 'Edebiyat' && record.title === 'Şiirler'
    ? record.title + ' — ' + record.author : record.title;
  const subtitle = [record.author, record.date].filter(Boolean).join(' · ');
  return [...document.querySelectorAll('.node')].find(card =>
    card.querySelector('.t')?.textContent === title &&
    (card.querySelector('.s')?.textContent === subtitle ||
      (record.category === 'Mimari' && card.querySelector('.s')?.textContent === record.region))
  );
}

function focusCard(card) {
  const search = document.getElementById('searchInput');
  if (search?.value) {
    search.value = '';
    search.dispatchEvent(new Event('input'));
  }
  document.querySelector('.route-active')?.click();
  document.querySelector('.fe-target')?.classList.remove('fe-target');
  card.classList.add('fe-target');
  card.tabIndex = -1;
  card.focus({ preventScroll: true });
  card.scrollIntoView({ block: 'center', inline: 'center' });
}

function recordCard(container, record, heading = 'h4') {
  const article = add(container, 'article');
  add(article, heading, record.title);
  add(article, 'p', [record.region, record.author, record.date].filter(Boolean).join(' · '));
  add(article, 'p', record.description);
  const card = mapCard(record);
  if (card) button(article, 'Haritada göster', () => { container.closest('.v5-overlay')?.remove(); focusCard(card); });
  if (typeof record.source === 'string' && /^https?:\/\//i.test(record.source)) {
    const source = add(article, 'a', 'Kaynağı aç ↗');
    source.href = record.source;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
  }
  return article;
}

function createVisualAtlas(visual, { periods, records }) {
  const periodChoices = periods.map(period => [period.id, period.title]);
  const visualFilters = add(visual, 'div');
  const visualContent = add(visual, 'div');
  visualContent.className = 'fe-grid';
  let periodId = '';
  let category = visualCategories[0];
  function showVisual() {
    visualContent.replaceChildren();
    const matches = records.filter(record => record.category === category &&
      (!periodId || record.period === periodId));
    for (const record of matches) recordCard(visualContent, record, 'h3');
    if (!matches.length) add(visualContent, 'p', 'Bu dönemde seçili kategoride kayıt bulunmuyor.');
  }
  options(visualFilters, 'Dönem', [['', 'Tüm dönemler'], ...periodChoices], value => {
    periodId = value;
    showVisual();
  });
  options(visualFilters, 'Kategori', visualCategories.map(value => [value, value]), value => {
    category = value;
    showVisual();
  });
  showVisual();
}

window.openFarEastVisualAtlas = () => {
  document.querySelector('.v5-overlay')?.remove();
  const overlay = add(document.body, 'div');
  overlay.className = 'v5-overlay';
  const modal = add(overlay, 'section');
  modal.className = 'v5-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-label', 'Görsel Atlas');
  modal.setAttribute('aria-modal', 'true');
  const close = button(modal, '×', () => overlay.remove());
  close.className = 'v5-close';
  close.setAttribute('aria-label', 'Kapat');
  overlay.addEventListener('click', event => {
    if (event.target === overlay) overlay.remove();
  });
  add(modal, 'h2', 'Görsel Atlas');
  const mount = add(modal, 'div');
  mount.id = 'fe-explore';
  createVisualAtlas(mount, JSON.parse(document.getElementById('fe-data').textContent).map);
  close.focus();
};
