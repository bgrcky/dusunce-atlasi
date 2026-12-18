const visualCategories = ['Görsel sanatlar', 'Mimari', 'Müzik'];

// Institutional media references, keyed by the Atlas record ID.
const seokguram = ['UNESCO Dünya Mirası', 'https://whc.unesco.org/en/list/736'];
const heritage = id => ['UNESCO Dünya Mirası', 'https://whc.unesco.org/en/list/' + id];
const kyoto = heritage('688/maps');
const koguryo = heritage('1091');
const tangeArchive = ['Japonya Ulusal Modern Mimarlık Arşivi', 'https://www.bunka.go.jp/nama/global/eng/archivalcollections/tange/index.html?menu=3-8'];
const media = {
  'fe-cn-bianzhong': ["Smithsonian · National Museum of Asian Art", "https://collections.si.edu/search/detail/edanmdm%3Afsg_S1987.7", null, "Bronz çan örneğini incele ↗"],
  'fe-cn-yayue': ["The Matheson Trust · Kore’deki Aak geleneği", "https://www.themathesontrust.org/library/munmyojeryeak", null, "Sonraki Kore uyarlamasını dinle ↗"],
  'fe-cn-fenghao': ["ChinaCulture.org", "https://en.chinaculture.org/library/2008-02/15/content_36824.htm"],
  'fe-cn-panlongcheng': ["Wuhan Belediyesi", "https://www.wuhan.gov.cn/wwwz/ywwz_1/H_1/NWP/202606/t20260615_2777519.shtml", null, "Yerleşim müzesinin sergisini gör ↗"],
  'fe-cn-ritual': ["CGTN · Qufu töreni", "https://www.youtube.com/watch?v=rdiJV-Q4tF4", null, "Günümüzdeki Qufu törenini izle ↗"],
  'fe-cn-zengbells': ["Hubei İl Müzesi", "https://www.hbww.org.cn/treasureofmuseum/p/11496.html", null, "Özgün çanları müzede incele ↗"],
  'fe-cn-dragon': ["Google Arts & Culture", "https://artsandculture.google.com/asset/silk-painting-of-man-riding-on-dragon-unknown/5gGOlEh16uokdA?hl=en"],
  'fe-vn-coloa': ["Vietnam Tourism", "https://www.vietnamtourism.com/en/places/hanoi/co-loa-citadel"],
  'fe-add-3-238': ["University of Pennsylvania · Sino-Platonic Papers", "https://www.sino-platonic.org/complete/spp077_19_han_dynasty_poetry.pdf#page=39", null, "Yuefu araştırmasını oku ↗"],
  'fe-add-4-240': ["Smithsonian Folkways", "https://folkways.si.edu/korean-traditional-performing-arts-association/sanjo-kayageum/world/music/track/smithsonian", null, "Gayageum sanjo icrasını dinle ↗"],
  'fe-add-5-242': ["Apple Music · Japon İmparatorluk Sarayı Müzik Bölümü", "https://music.apple.com/us/song/771559091", null, "Etenraku kaydını aç ↗"],
  'fe-add-5-243': ["Apple Music · Shingon icrası", "https://music.apple.com/us/song/201353736", null, "Shōmyō kaydını aç ↗"],
  'fe-add-6-244': ["The Matheson Trust", "https://www.themathesontrust.org/library/munmyojeryeak", null, "Munmyo Jeryeak icrasını dinle ↗"],
  'fe-add-6-246': ["Apple Music · Xuan Lijun", "https://music.apple.com/us/song/1645240117", null, "Yangguan Sandie kaydını aç ↗"],
  'fe-add-8-251': ["Apple Music · Riley Kelly Lee", "https://music.apple.com/us/album/shakuhachi-honkyoku-japanese-flute-played-by-riley/214930020", null, "Honkyoku kayıtlarını aç ↗"],
  'fe-add-9-254': ["Apple Music Classical", "https://classical.music.apple.com/us/work/rentaro-taki-1879-pp1", null, "Kōjō no Tsuki kayıtlarını aç ↗"],
  'fe-add-9-256': ["Naxos · YouTube", "https://www.youtube.com/watch?v=KoUXZUNn-vU", null, "Kantattan bir bölüm dinle ↗"],
  'fe-add-10-258': ["Esprit Orchestra ve Nagata Shachu · YouTube", "https://www.youtube.com/watch?v=Xf0yks4zFFQ", null, "Mono-Prism icrasını izle ↗"],
  'fe-add-10-262': ["Apple Music · China Central Symphony Orchestra", "https://music.apple.com/us/song/268873325", null, "Orkestra yorumunu aç ↗"],
  'fe-add-10-263': ["IRCAM", "https://resources.ircam.fr/en/work/the-map", null, "Eseri ve prömiyer künyesini incele ↗"],
  'fe-add-10-264': ["Apple Music", "https://music.apple.com/us/album/isang-yun-chamber-music/336887011", null, "Solo klarnet yorumunu aç ↗"],
  'fe-add-10-265': ["Apple Music · Khánh Ly, Hồng Nhung ve Cẩm Vân", "https://music.apple.com/us/song/1563538519", null, "Şarkının kaydını aç ↗"],
  'fe-add-3-268': ["Xi’an Belediyesi", "https://en.xa.gov.cn/MediaCenter/News/2100152545120456705.html", null, "Han Yangling yeraltı sergisini incele ↗"],
  'fe-add-2-356': ["Hunan İl Müzesi · Google Arts & Culture", "https://artsandculture.google.com/asset/figure-with-dragon-and-phoenix-unknown/rwGuei3g7DFIkA?hl=en"],
  'fe-add-2-357': ["Hubei İl Müzesi", "https://www.hbww.org.cn/lacquerware/index.html", null, "Müzenin lake koleksiyonunu incele ↗"],
  'fe-add-2-358': ["Tokyo Ulusal Müzesi · Cultural Properties Center", "https://cpcp.nich.go.jp/modules/r_db/index.php?controller=dtl&id=45&lang=en&t=db_hukusei"],
  'fe-add-3-360': ["Smarthistory", "https://smarthistory.org/funeral-banner-of-lady-dai-xin-zhui/"],
  'fe-add-3-361': ["China Central Television", "https://english.cctv.cn/2025/07/16/ARTIEDxXtqrmPbKZeIVFG8Ts250716.shtml"],
  'fe-add-3-362': ["Museum of Fine Arts, Houston", "https://emuseum.mfah.org/objects/136635/visit", null, "Kabartmanın kâğıt baskısını incele ↗"],
  'fe-add-5-366': ["AMICA · Museum of Fine Arts, Boston", "https://amica.davidrumsey.com/amico1033128-17069.html"],
  'fe-add-5-369': ["Hōryū-ji Tapınağı", "https://www.horyuji.or.jp/en/garan/kondo/detail/"],
  'fe-add-6-373': ["Pekin Saray Müzesi", "https://www.dpm.org.cn/collection/paint/228226.html"],
  'fe-add-6-375': ["Asian Art Museum", "https://exhibitions.asianart.org/exhibitions/the-heart-of-zen/"],
  'fe-add-7-378': ["Google Arts & Culture", "https://artsandculture.google.com/asset/lofty-mount-lu-0184/dAE_is42nypNoQ"],
  'fe-add-7-379': ["Cleveland Museum of Art", "https://www.clevelandart.org/print/art/1980.10"],
  'fe-add-7-380': ["Tokyo Ulusal Müzesi · e-Museum", "https://emuseum.nich.go.jp/detail?content_base_id=100146&content_part_id=001&content_pict_id=002&langId=en"],
  'fe-add-7-381': ["Tokyo Ulusal Müzesi", "https://www.tnm.jp/modules/r_free_page/index.php?id=657&lang=en"],
  'fe-add-7-382': ["Tokyo Ulusal Müzesi", "https://www.tnm.jp/modules/r_collection/index.php?colid=A1069&controller=dtl&lang=en&t=now"],
  'fe-add-7-383': ["The Metropolitan Museum of Art", "https://resources.metmuseum.org/resources/metpublications/pdf/Art_of_the_Korean_Renaissance_1400_1600.pdf#page=45"],
  'fe-add-8-384': ["Freie Universität Berlin · Araştırma arşivi", "https://refubium.fu-berlin.de/bitstream/handle/fub188/1580/Diss_online_Hertel_2017.pdf?sequence=1#page=21", null, "Eserin akademik incelemesini aç ↗"],
  'fe-add-8-388': ["Kore Ulusal Müzesi", "https://www.museum.go.kr/ENG/contents/E0401000000.do?relicRecommendId=1818797&schM=view"],
  'fe-add-8-389': ["Kore Ulusal Müzesi", "https://www.museum.go.kr/ENG/contents/E0403000000.do?relicId=551&schM=relic_represent_view"],
  'fe-add-9-392': ["Tokyo Sanat Üniversitesi Müzesi", "https://jmapps.ne.jp/geidai/det.html?data_id=4126"],
  'fe-add-9-393': ["Art Platform Japan · MOMAT", "https://artplatform.go.jp/collections/W624131"],
  'fe-add-9-394': ["Pekin Belediyesi · Xu Beihong Anı Müzesi", "https://english.beijing.gov.cn/beijinginfo/culture/culturaltreasures/cityofmuseums/list/202604/t20260423_4606080.html"],
  'fe-add-9-395': ["Fukuoka Asian Art Museum", "https://jmapps.ne.jp/faam_en/det.html?data_id=3790"],
  'fe-add-10-396': ["Google Arts & Culture", "https://artsandculture.google.com/asset/the-land-is-so-rich-in-beauty-fu-baoshi/eAFmLTgCmDH8iw?hl=en"],
  'fe-add-10-398': ["Cai Guo-Qiang · Proje arşivi", "https://caiguoqiang.com/projects/projects-2014/the-ninth-wave/"],
  'fe-add-10-399': ["Smithsonian · Hirshhorn Museum", "https://hirshhorn.si.edu/collection/artwork/?edanUrl=edanmdm%3Ahmsg_2020.003", null, "1965 tarihli Phalli’s Field kurulumunu incele ↗"],
  'fe-add-10-402': ["Artangel · Proje arşivi", "https://www.artangel.org.uk/project/the-colony/"],
  'fe-jp-yoshinogari': ['Yoshinogari Tarih Parkı', 'https://www.yoshinogari.jp/en/information/overview/'],
  'fe-add-6-279': ['Japonya Ulusal Turizm Kurumu', 'https://faq.japan-travel.jnto.go.jp/en/spot/1584/'],
  'fe-add-6-280': ['Vietnam Tourism', 'https://vietnam.travel/things-to-do/hanoi-six-heritage-sites/'],
  'fe-add-8-290': ['Japonya İmparatorluk Sarayı Ajansı', 'https://kyoto-gosho.kunaicho.go.jp/en/katsura-rikyu/visit'],
  'fe-add-9-293': ['Japonya Ulusal Turizm Kurumu', 'https://faq.japan-travel.jnto.go.jp/en/spot/1710/'],
  'fe-add-9-294': ['Japonya Ulusal Turizm Kurumu', 'https://www.japan.travel/en/spot/1666/'],
  'fe-add-9-295': ['Visit Hanoi · Hanoi Belediyesi', 'https://visithanoi.hanoi.gov.vn/hanoi-heritage/hanoi-opera-house-a-symbol-of-the-capitals-architecture-culture-and-art'],
  'fe-add-9-296': ['Nanjing Belediyesi · Zhongshan Mountain National Park', 'https://zschina.nanjing.gov.cn/lyzx/202506/t20250623_5591074.html'],
  'fe-add-10-297': tangeArchive,
  'fe-add-10-298': tangeArchive,
  'fe-add-10-299': ['Pritzker Mimarlık Ödülü', 'https://www.pritzkerprize.com/laureates/1995'],
  'fe-add-10-300': ['MoMA · Toyo Ito mimari maketi', 'https://www.moma.org/collection/works/1034', null, 'Mimari maketi incele ↗'],
  'fe-add-10-301': ['Pritzker Mimarlık Ödülü', 'https://www.pritzkerprize.com/sites/default/files/file_fields/field_files_inline/2012_essay.pdf#page=1'],
  'fe-add-10-303': ['ArchDaily · VTN Architects', 'https://www.archdaily.com/518304/house-for-trees-vo-trong-nghia-architects'],
  'fe-cn-houmuwu': ['Çin Ulusal Müzesi', 'https://en.chnmuseum.cn/collections_577/collection_highlights_608/artifacts_handed___down_from_ancient_times_612/201911/t20191121_172579.html'],
  'fe-cn-sanxingdui': ['Hong Kong Palace Museum', 'https://www.hkpm.org.hk/en/g8-gazing-at-sanxingdui-label-2'],
  'fe-jp-dogu': ['The Metropolitan Museum of Art', 'https://www.metmuseum.org/art/collection/search/45533',
    'https://collectionapi.metmuseum.org/api/collection/v1/iiif/45533/1348485/main-image'],
  'fe-vn-ngoclu': ['Vietnam Ulusal Tarih Müzesi', 'https://vnmh.com.vn/en/Articles/1004/13749/the-ngoc-lu-drum-lsb-5722.html'],
  'fe-add-4-364': ['Smithsonian · National Museum of Asian Art', 'https://asia.si.edu/education/educator-resources/teaching-china-with-the-smithsonian/explore-by-object/nymph-of-the-luo-river/'],
  'fe-add-6-374': ['National Palace Museum · Google Arts & Culture', 'https://artsandculture.google.com/story/GwUhSlv0zyTfKg?hl=en'],
  'fe-add-6-376': ['Japan Search · National Diet Library', 'https://jpsearch.go.jp/en/gallery/ndl-14J962qEkjE'],
  'fe-add-6-377': ['The Metropolitan Museum of Art', 'https://www.metmuseum.org/art/collection/search/36029',
    'https://collectionapi.metmuseum.org/api/collection/v1/iiif/36029/1838643/main-image'],
  'fe-add-8-385': ['Nezu Museum', 'https://www.nezu-muse.or.jp/en/collection/detail.php?id=10301'],
  'fe-add-10-400': ['SFMOMA · 1978 sürümü', 'https://www.sfmoma.org/artwork/2015.114/', null, '1978 sürümünü incele ↗'],
  'fe-add-10-401': ['Pinault Collection', 'https://lesoeuvres.pinaultcollection.com/en/artwork/line'],
  'fe-add-3-239': ['Apple Music · Yao Gongbai', 'https://music.apple.com/us/song/1664371696', null, 'Kaydı dinle ↗'],
  'fe-add-8-250': ['Apple Music', 'https://music.apple.com/us/album/the-traditional-music-of-japan/1775348906', null, 'Albümdeki Rokudan kaydını aç ↗'],
  'fe-add-9-255': ['Apple Music · Tomoko Sunazaki ve Dōzan Fujiwara', 'https://music.apple.com/us/album/haru-no-umi-miyagi-michio-sakuhinshu/1758665535', null, 'Haru no Umi kaydını aç ↗'],
  'fe-add-10-257': ['Apple Music Classical', 'https://classical.music.apple.com/us/album/1452552056', null, 'November Steps kesitlerini dinle ↗'],
  'fe-add-10-261': ['Apple Music Classical · New Zealand Symphony Orchestra', 'https://classical.music.apple.com/us/album/65229465', null, 'Konçerto kaydını aç ↗'],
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
  'fe-add-6-371': ['National Palace Museum', 'https://digitalarchive.npm.gov.tw/opendata/Pub/DetailEng/14563?dep=P&mode=full'],
  'fe-add-6-372': ['National Palace Museum', 'https://digitalarchive.npm.gov.tw/Collection/Detail?dep=P&id=47'],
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
  if (document.body.classList.contains('m2-active')) document.body.classList.add('m2-desktop-mode');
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
  const item = record.media || media[record.id];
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

async function loadWesternVisualData() {
  const names = ['western', 'eraArch', 'eraMusic', 'nedenKavram', 'donemGorsellerWestern'];
  const [western, architecture, music, descriptions, images] = await Promise.all(names.map(async name => {
    const response = await fetch('/data/' + name + '.json');
    if (!response.ok) throw new Error(name);
    return response.json();
  }));
  const periods = western.map((period, index) => ({id: String(index), title: period.donem}));
  const records = periods.flatMap(({id}, index) => [
    ...western[index].eserler.filter(work => work.kategori === 'sanat').map(work => ({
      title: work.eser, author: work.yazar, description: descriptions[work.eser]?.neden, category: 'Görsel sanatlar'
    })),
    ...architecture[index].map(work => ({
      title: work.eser, author: work.uslup, region: work.konum, source: work.wikiUrl, category: 'Mimari'
    })),
    ...music[index].map(work => ({
      title: work.eser, author: work.sanatci, category: 'Müzik'
    })),
    ...(images[index]?.hero ? [{
      title: images[index].heroCaption,
      category: 'Görsel sanatlar',
      media: ['Wikimedia Commons', images[index].hero, images[index].hero, 'Görseli aç ↗']
    }] : [])
  ].map(record => ({...record, period: id})));
  return {periods, records};
}

window.openFarEastVisualAtlas = async () => {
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
  close.focus();
  const payload = document.getElementById('fe-data');
  try {
    if (!payload) add(mount, 'p', 'Görsel Atlas yükleniyor…');
    const data = payload ? JSON.parse(payload.textContent).map : await loadWesternVisualData();
    mount.replaceChildren();
    createVisualAtlas(mount, data);
  } catch (error) {
    mount.replaceChildren();
    add(mount, 'p', 'Görsel Atlas yüklenemedi. Pencereyi kapatıp yeniden açabilirsin.');
  }
};
