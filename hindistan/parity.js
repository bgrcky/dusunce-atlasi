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
  const world = [
    {
      label: 'MÖ 6.–4. yüzyıllar',
      bati: 'Yunan dünyasında erdem, bilgi ve polis üzerine felsefi tartışmalar gelişir.',
      dogu: 'Ganj havzasında Budist ve Caynacı topluluklar eylem, zarar vermeme ve kurtuluş üzerine farklı yollar kurar.',
      olay: 'İyi yaşamın ne olduğu, farklı kurum ve pratikler içinde tartışılır.'
    },
    {
      label: '11.–13. yüzyıllar',
      bati: 'Avrupa’da skolastik düşünce metin yorumu ve akıl yürütme yöntemleri geliştirir.',
      dogu: 'Vedānta yorumları ayrışır. Hint altkıtasında yeni mantık ve yerel dilde adanmışlık gelenekleri belirginleşir.',
      olay: 'Metne bağlılık ile kavramsal yenilik bir arada görülebilir.'
    },
    {
      label: '17. yüzyıl',
      bati: 'Avrupa’da bilimsel yöntem, dinî otorite ve siyasal meşruiyet tartışmaları hızlanır.',
      dogu: 'Babür çevresinde Dârâ Şikûh Upanişadları Farsçaya aktarır. Sih toplulukları ilahi ve topluluk pratiklerini geliştirir.',
      olay: 'Farklı bilgi dillerinin karşılaşması birden fazla merkezde yaşanır.'
    },
    {
      label: '20. yüzyılın ilk yarısı',
      bati: 'Dünya savaşları ve imparatorlukların krizi demokrasi ve yurttaşlığı yeniden gündeme getirir.',
      dogu: 'Gandhi, Tagore ve Ambedkar özyönetim, ulusçuluk ve toplumsal eşitliği farklı açılardan tartışır.',
      olay: 'Siyasal özgürlük, temsil ve toplumsal eşitlik ayrı sorular olarak görünür.'
    }
  ];
  const comparisons = [
    {
      soru: 'Benliği deneyimde nasıl tanırız?',
      bati: 'David Hume · İnsan Doğası Üzerine Bir İnceleme',
      batiCevap: 'İç gözlemde sürekli bir benlikten ziyade birbirini izleyen algılarla karşılaşırız.',
      dogu: 'Anattalakkhaṇa Sutta',
      doguCevap: 'Beden, duyum ve öteki deneyim kümeleri değiştiği ve tam denetlenemediği için kalıcı benlik olarak alınmaz.',
      not: 'Bu tematik eşleştirmede Budist çözümleme, bağlanma ve acıdan kurtulma pratiğinin parçasıdır.'
    },
    {
      soru: 'Yurttaşlık için hangi eşitlik gerekir?',
      bati: 'Rousseau · Toplum Sözleşmesi',
      batiCevap: 'Siyasal meşruiyet, yurttaşların ortak yasaya özgür ve eşit biçimde katılmasına dayanır.',
      dogu: 'Ambedkar · Kastın Yok Edilmesi',
      doguCevap: 'Kast hiyerarşisi, toplumsal ilişkileri ve eşit katılımı daha baştan sınırlar.',
      not: 'Siyasal eşitlik ile gündelik hayatın kurumları arasındaki bağ, iki metne farklı sorularla yaklaşmayı sağlar.'
    }
  ];
  window.atlasMapConfig = {
    label: 'Hindistan',
    readingKey: 'atlas-india:okuma-durumu',
    western,
    periods,
    links,
    ideas,
    editorialRoutes,
    editorialTitle: 'Bir fikrin Hindistan’daki yolculuğu',
    years: map.periods.map(period => period.year),
    timespan: '3.500 yıl',
    features: [ideas, companion, world, questions, { edges: links }, comparisons, periods.map(period => period.context)]
  };
})();
