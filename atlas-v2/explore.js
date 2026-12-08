const visualCategories = ['Görsel sanatlar', 'Mimari', 'Müzik'];

// Institutional media references, keyed by the Atlas record ID.
const seokguram = ['UNESCO Dünya Mirası', 'https://whc.unesco.org/en/list/736'];
const heritage = id => ['UNESCO Dünya Mirası', 'https://whc.unesco.org/en/list/' + id];
const kyoto = heritage('688/maps');
const koguryo = heritage('1091');
const songLandscapes = ['National Palace Museum', 'https://www.npm.gov.tw/Exhibition-Content.aspx?l=2&sno=04011674'];
const media = {
  'fe-cn-yinxu': heritage('1114'),
  'fe-cn-qufu': heritage('704'),
  'fe-add-3-266': heritage('441'),
  'fe-add-3-267': heritage('1442/maps'),
  'fe-add-4-269': heritage('440'),
  'fe-add-4-270': heritage('1039'),
  'fe-add-4-271': heritage('1003'),
  'fe-add-4-272': koguryo,
  'fe-add-5-274': heritage('870/maps'),
  'fe-add-6-278': kyoto,
  'fe-add-6-281': heritage('737'),
  'fe-add-7-282': heritage('439'),
  'fe-add-7-283': heritage('881'),
  'fe-add-7-284': heritage('813/maps/'),
  'fe-add-7-285': kyoto,
  'fe-add-7-286': heritage('661'),
  'fe-add-7-287': kyoto,
  'fe-add-7-288': heritage('816'),
  'fe-add-8-289': heritage('707'),
  'fe-add-8-291': heritage('817'),
  'fe-add-8-292': heritage('678'),
  'fe-add-10-302': ['Zaha Hadid Architects', 'https://www.zaha-hadid.com/2019/03/21/dongdaemun-design-plaza-celebrates-its-5th-anniversary/'],
  'fe-add-4-365': koguryo,
  'fe-add-6-371': songLandscapes,
  'fe-add-6-372': songLandscapes,
  'fe-add-8-387': ['The Metropolitan Museum of Art', 'https://www.metmuseum.org/art/collection/search/55736',
    'https://collectionapi.metmuseum.org/api/collection/v1/iiif/55736/140201/main-image'],
  'fe-add-8-390': ['UNESCO Somut Olmayan Kültürel Miras', 'https://ich.unesco.org/en/USL/craft-of-making-ong-h-folk-woodblock-printings-01737'],
  'fe-add-9-391': ['The Metropolitan Museum of Art', 'https://www.metmuseum.org/art/collection/search/37386',
    'https://collectionapi.metmuseum.org/api/collection/v1/iiif/37386/131706/main-image'],
  'fe-add-10-397': ['Tate · Sanatçı söyleşisi', 'https://www.youtube.com/watch?v=PueYywpkJW8', null, 'Sanatçı söyleşisini izle ↗'],
  'fe-add-6-245': ['UNESCO Somut Olmayan Kültürel Miras', 'https://ich.unesco.org/en/video/1189'],
  'fe-add-10-259': ['Apple Music', 'https://music.apple.com/us/album/thousand-knives-ep/330744443', null, 'Kaydı dinle ↗'],
  'fe-add-10-260': ['Apple Music', 'https://music.apple.com/us/album/async/1507014129', null, 'Albümü dinle ↗'],
  'fe-add-3-359': ['UNESCO Dünya Mirası', 'https://whc.unesco.org/en/list/441'],
  'fe-add-4-363': ['British Museum · Google Arts & Culture', 'https://artsandculture.google.com/asset/admonitions-scroll/nwE-8S72ewLhIA?hl=en'],
  'fe-add-5-367': ['The Metropolitan Museum of Art', 'https://www.metmuseum.org/art/collection/search/39901',
    'https://collectionapi.metmuseum.org/api/collection/v1/iiif/39901/148136/main-image'],
  'fe-add-5-368': ['Museum of Fine Arts, Boston', 'https://www.mfa.org/exhibitions/court-ladies-or-pin-up-girls'],
  'fe-add-5-370': seokguram,
  'fe-add-8-386': ['The Metropolitan Museum of Art', 'https://www.metmuseum.org/art/collection/search/36491',
    'https://collectionapi.metmuseum.org/api/collection/v1/iiif/36491/140211/main-image'],
  'fe-add-5-273': ['UNESCO Dünya Mirası', 'https://whc.unesco.org/en/list/660/'],
  'fe-add-5-275': seokguram,
  'fe-add-5-276': seokguram,
  'fe-add-5-277': ['UNESCO Dünya Mirası', 'https://whc.unesco.org/en/list/949'],
  'fe-add-5-241': ['UNESCO Somut Olmayan Kültürel Miras', 'https://ich.unesco.org/en/RL/gagaku-00265'],
  'fe-add-7-247': ['UNESCO Somut Olmayan Kültürel Miras', 'https://ich.unesco.org/en/video/41393'],
  'fe-add-7-248': ['UNESCO / NHK', 'https://whc.unesco.org/en/list/0738/video'],
  'fe-add-7-249': ['UNESCO · YouTube', 'https://www.youtube.com/watch?v=G5X7KUtbEkk'],
  'fe-add-8-252': ['UNESCO Somut Olmayan Kültürel Miras', 'https://ich.unesco.org/en/video/41628'],
  'fe-add-8-253': ['UNESCO · YouTube', 'https://www.youtube.com/watch?v=vtV3iAuYN48']
};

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

function externalLink(parent, name, url) {
  const link = add(parent, 'a', name);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function addMedia(article, record, item) {
  const [credit, url, imageUrl, linkLabel] = item;
  if (imageUrl) {
    const figure = add(article, 'figure');
    figure.className = 'fe-artwork';
    const image = add(figure, 'img');
    image.src = imageUrl;
    image.alt = record.title;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('error', () => figure.remove(), { once: true });
    add(figure, 'figcaption', credit + ' · Kamu malı');
  }
  const label = record.category === 'Müzik' ? 'İcrayı izle ve dinle ↗'
    : record.category === 'Mimari' ? 'Yapıyı incele ↗' : 'Eseri arşivde gör ↗';
  const link = externalLink(article, linkLabel || label, url);
  link.title = credit;
}

function recordCard(container, record, heading = 'h4') {
  const article = add(container, 'article');
  add(article, heading, record.title);
  add(article, 'p', [record.region, record.author, record.date].filter(Boolean).join(' · '));
  add(article, 'p', record.description);
  const item = media[record.id];
  if (item) addMedia(article, record, item);
  const card = mapCard(record);
  if (card) button(article, 'Haritada göster', () => { container.closest('.v5-overlay')?.remove(); focusCard(card); });
  if (typeof record.source === 'string' && /^https?:\/\//i.test(record.source) && item?.[1] !== record.source) {
    externalLink(article, 'Kaynağı aç ↗', record.source);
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
