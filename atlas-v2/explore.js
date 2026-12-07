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

function panel(parent, label) {
  const details = add(parent, 'details');
  add(details, 'summary', label);
  return add(details, 'div');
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
  if (card) button(article, 'Haritada göster', () => focusCard(card));
  if (typeof record.source === 'string' && /^https?:\/\//i.test(record.source)) {
    const source = add(article, 'a', 'Kaynağı aç ↗');
    source.href = record.source;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
  }
  return article;
}

function createExplorer(mount, map) {
  const { periods, records, links } = map;
  const byId = new Map(records.map(record => [record.id, record]));
  const periodChoices = periods.map(period => [period.id, period.title]);
  const relations = panel(mount, 'Fikir bağlantıları');
  const relationsList = add(relations, 'ul');
  const relationOptions = [['', 'Tümü'], ...[...new Set(links.map(link => link.label))]
    .map(label => [label, label])];

  function showRelations(type) {
    relationsList.replaceChildren();
    for (const link of links.filter(link => !type || link.label === type)) {
      const item = add(relationsList, 'li');
      for (const [index, id] of [link.from, link.to].entries()) {
        if (index) add(item, 'span', ' → ');
        const record = byId.get(id);
        const card = record && mapCard(record);
        if (card) button(item, record.title, () => focusCard(card));
        else add(item, 'span', record?.title ?? id);
      }
      add(item, 'p', link.label);
    }
  }

  const relationFilter = document.createElement('div');
  relations.prepend(relationFilter);
  options(relationFilter, 'Bağlantı türü', relationOptions, showRelations);
  showRelations('');

  const timeline = panel(mount, 'Zaman çizelgesi');
  add(timeline, 'p', map.periodizationNote);
  const timelineFilters = add(timeline, 'div');
  const timelineContent = add(timeline, 'div');
  let currentPeriod = periods[0];
  function showPeriod(id) {
    currentPeriod = periods.find(period => period.id === id);
    timelineContent.replaceChildren();
    add(timelineContent, 'h3', currentPeriod.title + ' · ' + currentPeriod.date);
    add(timelineContent, 'p', currentPeriod.question);
    add(timelineContent, 'p', currentPeriod.story);
    add(timelineContent, 'p', currentPeriod.schools.join(' · '));
    button(timelineContent, 'Haritada döneme git', () => {
      document.querySelectorAll('#navEras button')[periods.indexOf(currentPeriod)]?.click();
      document.querySelector('.scroll')?.scrollIntoView();
    });
    const milestones = add(timelineContent, 'div');
    milestones.className = 'fe-grid';
    for (const record of records.filter(record => record.period === id && record.category === 'Tarih')) {
      recordCard(milestones, record);
    }
  }
  options(timelineFilters, 'Dönem', periodChoices.map(([id, title], index) =>
    [id, periods[index].date + ' · ' + title]), showPeriod);
  showPeriod(currentPeriod.id);

  const visual = panel(mount, 'Görsel Atlas');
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

const mount = document.getElementById('fe-explore');
try {
  createExplorer(mount, JSON.parse(document.getElementById('fe-data').textContent));
} catch (error) {
  mount.textContent = 'Keşif bölümü yüklenemedi. Sayfayı yenileyerek tekrar dene.';
  console.error(error);
}
