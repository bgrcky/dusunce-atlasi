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
  const types = {
    'Düşünsel devamlılık': 'gelenek_devami',
    'İnsan doğası tartışması': 'karsilastirma',
    'Tematik yakınlık': 'kavramsal_gecis',
    'Legalist düşünce': 'gelenek_devami',
    'Yönetim anlayışlarının karşılaştırılması': 'karsilastirma',
    'Yorum': 'yorum',
    'Klasik yorum': 'yorum',
    'Derleme ve devamlılık': 'gelenek_devami',
    'İlke ve zihin tartışması': 'elestiri_cevap',
    "Kore'de alımlanma": 'gelenek_devami',
    'Eleştiri ve yanıt': 'elestiri_cevap',
    'Saf Ülke devamlılığı': 'gelenek_devami',
    'Metinsel temel': 'dogrudan_etki',
    'Kavram yorumu': 'yorum',
    'Ortak düşünürün mirası': 'kavramsal_gecis',
    'Aşamalı yol geleneği': 'gelenek_devami',
    'Kyoto Okulu devamlılığı': 'gelenek_devami'
  };
  const wang = 'https://plato.stanford.edu/entries/wang-yangming/';
  const nichiren = 'https://www.jstage.jst.go.jp/article/ibk/70/1/70_241/_article/-char/en';
  const newLinks = [
    ['fe-add-6-67', 'fe-add-6-68', 'İlke ve zihnin rolü üzerine görüş ayrılığı', 'karsilastirma', wang],
    ['fe-add-6-68', 'fe-add-7-87', 'Lu’nun Zhu Xi eleştirisinin geliştirilmesi', 'gelenek_devami', wang],
    ['fe-add-6-77', 'fe-add-6-75', 'Nichiren’in Hōnen’in nembutsu öğretisine eleştirisi', 'elestiri_cevap', nichiren],
    ['fe-add-6-76', 'fe-add-6-74', 'Shinran’ın öğretisinin öğrencisinin aktarımında izlenmesi', 'gelenek_devami', 'https://www.usp.ac.jp/user/usp/kenkyu/gyouseki/center/center_kiyou_09_2004.pdf#page=7']
  ];
  const links = [
    ...map.links.map(({from, to, label}) => [from, to, label, types[label]]),
    ...newLinks,
    ["fe-cn-yijing","fe-add-3-36","Değişimler Kitabı’nın kozmik değişim örüntülerini, Huainanzi’nin kozmik düzeni yönetimle ilişkilendiren yaklaşımıyla karşılaştır.","karsilastirma"],
    ["fe-cn-lunyu","fe-cn-mozi","Konuşmalar’daki aile ve ritüel sorumluluklarını Mozi’nin ayrım gözetmeyen ilgi anlayışıyla karşılaştır.","karsilastirma"],
    ["fe-cn-yijing","fe-add-3-39","Değişimler Kitabı’nın kehanet geleneğindeki rolünü, Lunheng’in kehanet ve alamet açıklamalarına yönelttiği eleştirilerle birlikte oku.","karsilastirma"],
    ["fe-add-4-49","fe-add-4-50","Lotus Sutra’nın farklı öğretim yollarına verdiği yeri, Vimalakirti Sutra’nın bir laik uygulayıcı üzerinden sunduğu bilgelik anlayışıyla karşılaştır.","karsilastirma"],
    ["fe-add-5-52","fe-add-6-79","Platform Sutra’da öne çıkan ani uyanışı, Zihni Geliştirmenin Sırları’nda uyanış sonrasında süren aşamalı eğitimle birlikte oku.","karsilastirma"],
    ["fe-add-5-52","fe-add-6-72","Platform Sutra ani uyanışa vurgu yapar. Shōbōgenzō, Zen pratiği ile aydınlanmanın nasıl birlikte düşünülebileceğini ele alır.","karsilastirma"],
    ["fe-add-6-80","fe-add-10-157","Khóa Hư Lục’taki tövbe ve meditasyon öğütlerini, Farkındalık Mucizesi’nin gündelik dikkat alıştırmalarıyla karşılaştır.","karsilastirma"],
    ["fe-add-8-102","fe-add-8-115","Şafağı Beklemek hükümdarın yetkisini sorgular. Halkı Yönetmek Üzerine Öğütler adalet ve kamu yararını yerel yöneticinin görevleri üzerinden ele alır.","karsilastirma"],
    ["fe-add-9-130","fe-add-9-132","Kadınların Kurtuluşu Üzerine toplumsal bağımlılığın koşullarını inceler. Eğitim Üzerine Teşvik bireysel bağımsızlıkta eğitime yer verir.","karsilastirma"],
    ["fe-add-9-142","fe-add-9-133","Donggyeong Daejeon’un göksel ilkeyi manevi yaşamla ilişkilendirme biçimini, İyinin Araştırılması’nın ahlakı deneyim üzerinden düşünme biçimiyle karşılaştır.","karsilastirma"],
    ["fe-add-9-133","fe-add-10-156","İyinin Araştırılması saf deneyimden yola çıkar. Fenomenoloji ve Diyalektik Materyalizm deneyimi materyalist tarih anlayışıyla ilişkilendirir.","karsilastirma"]
  ].map(([from, to, label, type, source]) => [key(byId.get(from)), key(byId.get(to)), label, type, null, source]);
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
    title: title(record),
    anaFikir: record.description,
    nedenOnemli: [record.author, record.date, record.region].filter(Boolean).join(' · '),
    fikirler: record.concepts || [],
    once: (record.prerequisites || []).map(id => title(byId.get(id))),
    sonra: map.records.filter(next => next.prerequisites?.includes(record.id)).map(title),
    priorKeys: (record.prerequisites || []).map(id => key(byId.get(id))),
    academic: record.academic,
    edition: editions[record.id]
  }]));
  const comparisons = [
    {
      soru: 'Erdem nasıl kazanılır?',
      bati: 'Aristoteles · Nikomakhos’a Etik',
      batiCevap: 'Karakter erdemleri tekrarlanan eylemlerle gelişir. Pratik bilgelik, somut durumda nasıl davranacağımıza karar vermemizi sağlar.',
      dogu: 'Konfüçyüs · Konuşmalar',
      doguCevap: 'Ritüel, aile ve topluluk içindeki davranışlara biçim verir. Ritüelin ahlaki değeri, içtenlik ve saygıyla icra edilmesine bağlıdır.',
      not: 'Her iki yaklaşımda da erdem pratikle gelişir. Ritüelin karakter eğitimindeki merkezi yeri Konfüçyüsçü yaklaşımın ayırt edici özelliğidir.',
      sources: [['Çin etiği', 'https://plato.stanford.edu/entries/ethics-chinese/'], ['Aristoteles’in etiği', 'https://plato.stanford.edu/entries/aristotle-ethics/']]
    },
    {
      soru: 'Yönetici ne zaman müdahale etmeli?',
      bati: 'Machiavelli · Prens',
      batiCevap: 'Yönetici, iktidarı korumak için değişen koşullara uyum sağlamalı ve gerektiğinde alışılmış ahlaki beklentilerden sapabilmelidir.',
      dogu: 'Laozi’ye atfedilir · Tao Te Ching',
      doguCevap: 'Wu wei yaklaşımı zorlayıcı müdahaleyi sınırlar. Ağır vergiler ve sert cezalar, yöneticinin zenginlik ve iktidar arzusunun sonuçları olarak eleştirilir.',
      not: 'Bu eşleştirme zor kullanmanın ve geri durmanın yönetimdeki yerini karşılaştırır.',
      sources: [['Machiavelli', 'https://plato.stanford.edu/entries/machiavelli/'], ['Laozi', 'https://plato.stanford.edu/entries/laozi/']]
    },
    {
      soru: 'İyi davranış için eğilimler nasıl eğitilir?',
      bati: 'Aristoteles · Nikomakhos’a Etik',
      batiCevap: 'Alışkanlıklar arzuları ve duyguları şekillendirir. Erdemli insan, doğru eylemi giderek daha isabetli ve tutarlı biçimde seçer.',
      dogu: 'Xunzi · Xunzi',
      doguCevap: 'İnsanların kendiliğinden eğilimleri toplumsal çatışmaya yol açabilir. Öğrenme, örnek alma ve ritüel bu eğilimleri dönüştürür.',
      not: 'İki metin ahlaki eğitimi ortak bir soru olarak ele alır. Xunzi, ritüelin toplumsal düzen kurmadaki rolünü özellikle vurgular.',
      sources: [['Aristoteles’in etiği', 'https://plato.stanford.edu/entries/aristotle-ethics/'], ['Xunzi', 'https://plato.stanford.edu/entries/xunzi/']]
    }
  ];
  const world = [
    {label:'MÖ 5.–4. yüzyıllar', bati:'Atina’da Sokrates, Platon ve Aristoteles erdem, iyi yaşam ve polis üzerine tartışır.', dogu:'Konfüçyüs’ün mirası ve Savaşan Devletler çağındaki düşünce okulları Çin’de ahlak ve yönetimi tartışır.', olay:'İki bölgede ahlaki eğitimin siyasi düzenle ilişkisini yan yana izle.', sources:[['Çin etiği', 'https://plato.stanford.edu/entries/ethics-chinese/'], ['Aristoteles’in etiği', 'https://plato.stanford.edu/entries/aristotle-ethics/']]},
    {label:'11.–13. yüzyıllar', bati:'Avrupa’da skolastik düşünce, Hristiyan teolojisiyle klasik felsefenin ilişkisini yeniden kurar.', dogu:'Song Çin’inde Neo-Konfüçyüsçü düşünce gelişir. Japonya’da Heian saray kültürünü Kamakura yönetimi izler.', olay:'Felsefe ve din, farklı kurumlar ve metin gelenekleri içinde yeniden yorumlanır.', sources:[['Çin kronolojisi', 'https://82nd-and-fifth.metmuseum.org/toah/ht/07/eac.html'], ['Japonya kronolojisi', 'https://artistproject.metmuseum.org/toah/ht/07/eaj.html']]},
    {label:'15.–16. yüzyıllar', bati:'Rönesans hümanizmi ve Machiavelli’nin siyaset düşüncesi, insan ve iktidar üzerine tartışmaları dönüştürür.', dogu:'Ming Çin’inde Wang Yangming ahlaki bilgi ile eylemin birliğini savunur.', olay:'Yönetim pratikleri ve ahlaki öz yetiştirme, iki ayrı düşünce gündemi olarak öne çıkar.', sources:[['Machiavelli', 'https://plato.stanford.edu/entries/machiavelli/'], ['Ming kronolojisi', 'https://artistproject.metmuseum.org/toah/ht/08/eac.html']]},
    {label:'17.–18. yüzyıllar', bati:'Hobbes, Locke ve Rousseau siyasi otoriteyi ve toplumsal sözleşmeyi tartışır.', dogu:'Qing Çin’inde metin araştırmaları, Tokugawa Japonya’sında ise Kokugaku ve Rangaku gibi öğrenme gelenekleri gelişir.', olay:'Siyasi düzenin temelleri ve klasik metinleri okuma biçimleri farklı coğrafyalarda yeniden ele alınır.'},
    {label:'19. yüzyıl', bati:'Sanayileşme, emek ve sınıf tartışmalarına yeni bir zemin açar.', dogu:'Afyon Savaşları Qing Çin’ini sarsar. 1868 Meiji Restorasyonu Japonya’daki kurumsal dönüşümü hızlandırır.', olay:'Sanayileşme ve imparatorluk rekabeti, Doğu Asya’daki reform gündemlerinin de parçası hâline gelir.'},
    {label:'1945–1970’ler', bati:'Savaş sonrası Avrupa’da varoluşçuluk, özgürlük ve sorumluluk tartışmalarını besler.', dogu:'Çin Halk Cumhuriyeti kurulur. Kore Savaşı ve Vietnam Savaşı bölgenin siyasi ve kültürel hafızasını şekillendirir.', olay:'Savaş sonrası sorumluluk, tanıklık ve hafıza farklı tarihsel deneyimlerle gündeme gelir.'}
  ];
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
    features: [ideas, companion, world, questions, { edges: links }, comparisons, periods.map(period => period.context)]
  };
})();
