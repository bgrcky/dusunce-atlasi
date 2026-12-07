(() => {
  const { map, western } = JSON.parse(document.getElementById('fe-data').textContent);
  const byId = new Map(map.records.map(record => [record.id, record]));
  const title = record => record.title === 'Şiirler' && record.category === 'Edebiyat'
    ? record.title + ' — ' + record.author : record.title;
  const key = record => record.category === 'Edebiyat' ? 'roman:' + title(record) : title(record);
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
    sonra: []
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
