(() => {
  const { map, western } = JSON.parse(document.getElementById('fe-data').textContent);
  const records = new Map(map.records.map(record => [record.id, record]));
  const key = record => record.category === 'Edebiyat' ? 'roman:' + record.title : record.title;
  const periods = map.periods.map((period, index) => {
    const works = map.records.filter(record => record.period === period.id && record.category === 'Felsefe');
    const history = map.records.filter(record => record.period === period.id && record.category === 'Tarih');
    return {
      title: western[index].donem,
      question: period.question,
      context: period.story,
      shift: history.map(record => record.title + ' (' + record.date + ')').join(' · '),
      thinkers: [...new Set(works.map(record => record.author))].slice(0, 5),
      works: works.slice(0, 5).map(record => record.title)
    };
  });
  const companion = Object.fromEntries(map.records.filter(record =>
    ['Felsefe', 'Edebiyat', 'Görsel sanatlar'].includes(record.category)
  ).map(record => [key(record), {
    title: record.title,
    anaFikir: record.description,
    nedenOnemli: [record.author, record.date].filter(Boolean).join(' · '),
    fikirler: record.concepts || [],
    priorKeys: (record.prerequisites || []).map(id => key(records.get(id))),
    academic: record.academic || (/^https:\/\//i.test(record.source || '') ? ['Eser kaynağını aç', record.source] : undefined)
  }]));
  const links = map.links.map(link => [
    key(records.get(link.fromId)), key(records.get(link.toId)), link.label, link.type, null, link.source
  ]);
  const ideas = map.routes.map(route => ({
    label: route.label,
    eserler: route.records.map(id => key(records.get(id)))
  }));
  const questions = map.routes.map((route, index) => ({
    soru: route.question,
    eserler: ideas[index].eserler
  }));
  const editorialRoutes = Object.fromEntries(map.routes.slice(0, 4).map(route => [
    route.label,
    route.records.slice(0, 8).map(id => {
      const record = records.get(id);
      return [record.title, record.concepts?.[0] || record.author];
    })
  ]));
  const world = map.world;
  const comparisons = map.comparisons;
  window.atlasMapConfig = {
    label: 'Orta Doğu',
    readingKey: 'atlas-middle-east:okuma-durumu',
    western,
    periods,
    links,
    ideas,
    editorialRoutes,
    editorialTitle: 'Bir fikrin Orta Doğu’daki yolculuğu',
    years: map.periods.map(period => period.year),
    timespan: '4.300 yıl',
    features: [ideas, companion, world, questions, { edges: links }, comparisons, periods.map(period => period.context)]
  };
})();
