(() => {
  const { map, western } = JSON.parse(document.getElementById('fe-data').textContent);
  const byId = new Map(map.records.map(record => [record.id, record]));
  const title = record => record.title === 'Şiirler' && record.category === 'Edebiyat'
    ? record.title + ' — ' + record.author : record.title;
  const key = record => record.category === 'Edebiyat' ? 'roman:' + title(record) : title(record);
  // Use record IDs so a display-title change cannot break a bibliographic match.
  const editions = {
    'fe-cn-lunyu': ['Konuşmalar', 'Türkiye İş Bankası Kültür Yayınları', 'Giray Fidan', '9786254053191', 'https://www.iskultur.com.tr/konusmalar.aspx'],
    'fe-cn-daodejing': ['Tao Te Ching', 'Türkiye İş Bankası Kültür Yayınları', 'Sonya Özbey', '9786053327073', 'https://www.iskultur.com.tr/tao-te-ching.aspx'],
    'fe-cn-sunzi': ['Savaş Sanatı', 'Türkiye İş Bankası Kültür Yayınları', 'Giray Fidan, Pulat Otkan', '9786053322696', 'https://www.iskultur.com.tr/savas-sanati.aspx'],
    'fe-add-6-175': ['Genji’nin Hikâyesi I–II (takım)', 'VakıfBank Kültür Yayınları', 'Oğuz Baykara', '9786256647671', 'https://vbky.com.tr/m/vbky-genji-nin-hikayesi-ni-yayimladi'],
    'fe-add-9-212': ['Ben Bir Kediyim', 'Ötüken Neşriyat', 'Samet Atik', '9786051557120', 'https://www.otuken.com.tr/ben-bir-kediyim'],
    'fe-add-9-215': ['Raşomon', 'İthaki Yayınları', 'Melek Çelik', '9786052650295', 'https://www.ithakiyayingrubu.com/rasomon'],
    'fe-add-10-220': ['Yaşamak', 'Jaguar Kitap', 'Bahar Kılıç', '9786056587887', 'https://jaguarkitap.com/kitaplar/yasamak/'],
    'fe-add-10-223': ['Üç Cisim Problemi', 'İthaki Yayınları', 'Zeynep Özmeral', '9786053754992', 'https://www.ithakiyayingrubu.com/uc-cisim-problemi'],
    'fe-add-10-224': ['İnsanlığımı Yitirirken', 'İthaki Yayınları', 'Peren Ercan', '9786258401479', 'https://www.ithakiyayingrubu.com/insanligimi-yitirirken'],
    'fe-add-10-229': ['Sahilde Kafka', 'Doğan Kitap', 'Hüseyin Can Erkin', '9786051113869', 'https://www.dogankitap.com.tr/kitap/sahilde-kafka'],
    'fe-add-10-231': ['Vejetaryen', 'April Yayıncılık', 'S. Göksel Türközü', '9786055162788', 'https://nobelkitap.com/kitap/vejetaryen'],
    'fe-add-10-232': ['Çocuk Geliyor', 'April Yayıncılık', 'S. Göksel Türközü', '9786058108837', 'https://nobelkitap.com/kitap/cocuk-geliyor']
  };
  const links = map.links.map(({ from, to, label }) => [key(byId.get(from)), key(byId.get(to)), label]);
  const ideas = map.routes.map(route => ({
    label: route.label,
    eserler: route.records.map(id => key(byId.get(id)))
  }));
  const periods = map.periods.map((period, index) => {
    const works = map.records.filter(record => record.period === period.id && record.category === 'Felsefe');
    const milestones = map.records.filter(record => record.period === period.id && record.category === 'Tarih');
    return {
      title: western[index].donem,
      question: period.question,
      context: period.story,
      shift: milestones.map(record => record.title + ' (' + record.date + ')').join(' · '),
      thinkers: [...new Set(works.map(record => record.author).filter(author => author && author !== 'Anonim'))].slice(0, 5),
      works: works.slice(0, 5).map(title)
    };
  });
  const companion = Object.fromEntries(map.records.filter(record =>
    ['Felsefe', 'Edebiyat', 'Görsel sanatlar'].includes(record.category)
  ).map(record => [key(record), {
    anaFikir: record.description,
    nedenOnemli: [record.author, record.date, record.region].filter(Boolean).join(' · '),
    fikirler: record.concepts || [],
    once: (record.prerequisites || []).map(id => title(byId.get(id))),
    sonra: map.records.filter(next => next.prerequisites?.includes(record.id)).map(title),
    edition: editions[record.id]
  }]));
  const questions = map.routes.map((route, index) => ({
    soru: route.label,
    eserler: ideas[index].eserler
  }));
  const editorialRoutes = Object.fromEntries([0, 1, 2, 3].map(index => {
    const route = map.routes[index];
    return [route.label, route.records.slice(0, 8).map(id => {
      const record = byId.get(id);
      return [title(record), record.concepts?.[0] || record.author];
    })];
  }));
  window.atlasMapConfig = {
    label: 'Uzak Doğu',
    readingKey: 'atlas-v2-fe:okuma-durumu',
    western,
    periods,
    links,
    ideas,
    editorialRoutes,
    editorialTitle: 'Bir fikrin Uzak Doğu’daki yolculuğu',
    years: ['MÖ 1600','MÖ 770','MÖ 221','220','589','960','1368','1644','1840','1945'],
    timespan: '3.600 yıl',
    features: [ideas, companion, [], questions, { edges: links }, [], periods.map(period => period.context)]
  };
})();
