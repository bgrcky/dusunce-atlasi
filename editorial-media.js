(function(){
 const commons='https://commons.wikimedia.org/wiki/';
 const fp=n=>commons+'Special:FilePath/'+encodeURIComponent(n);
 const regional={
  "in-1": [
    "Devanagari banner Rigveda MS2097.jpg",
    "Hint altkıtası · Rigveda’nın daha geç bir yazma nüshası"
  ],
  "in-2": [
    "Mahabodhi Temple at Bodh Gaya.JPG",
    "Bodh Gaya, Bihar · Buda’nın uyanışıyla ilişkilendirilen alan, bugünkü yapı daha geç"
  ],
  "in-3": [
    "Sanchi 001.jpg",
    "Sanchi, Madhya Pradesh · Büyük Stupa, MÖ 3. yy kökenli"
  ],
  "in-4": [
    "Varaha at Udayagiri.jpg",
    "Udayagiri, Madhya Pradesh · Gupta dönemi Varaha kabartması, 5. yy başı"
  ],
  "in-5": [
    "Nalanda Ruins.jpg",
    "Nalanda, Bihar · Budist öğrenim merkezinin kalıntıları"
  ],
  "in-6": [
    "Qutub Minar img 1.jpg",
    "Delhi · Kutub Minar, 12. yy sonu–13. yy"
  ],
  "in-7": [
    "Taj Mahal frontal.jpg",
    "Agra · Tac Mahal, 17. yy"
  ],
  "in-8": [
    "Portrait of Raja Ram Mohun Roy, 1833.jpg",
    "Bengal reform hareketi · Ram Mohan Roy, 1833 portresi"
  ],
  "in-9": [
    "Gandhi Salt March.jpg",
    "Gucerat · Gandhi ve Tuz Yürüyüşü, 1930"
  ],
  "in-10": [
    "Indian constitution- preamble.jpg",
    "Yeni Delhi · Hindistan Anayasası, 1950"
  ],
  "fe-1": [
    "Shang Ox Scapula Oracle Bone (44076644890).jpg",
    "Çin · Shang dönemi kehanet kemiği"
  ],
  "fe-2": [
    "Sword of Goujian, Hubei Provincial Museum, 2015-04-06 02.jpg",
    "Çin · Yue hükümdarı Goujian’ın kılıcı, MÖ 5. yy"
  ],
  "fe-3": [
    "Terracotta Army.jpg",
    "Xi’an, Çin · Qin’in toprak askerleri, MÖ 3. yy"
  ],
  "fe-4": [
    "Cave 20, Yungang Grottoes.jpg",
    "Datong, Çin · Yungang Mağaraları, Kuzey Wei dönemi"
  ],
  "fe-5": [
    "Dunhuang Mogao Ku 2013.12.31 09-32-51.jpg",
    "Dunhuang, Çin · Mogao Mağaraları, Tang dönemi"
  ],
  "fe-6": [
    "Along the River During the Qingming Festival (detail of original).jpg",
    "Çin · Zhang Zeduan’ın Qingming rulosu, Kuzey Song"
  ],
  "fe-7": [
    "Hall of Supreme Harmony 2018. Forbidden City.jpg",
    "Pekin, Çin · Ming döneminde kurulan Yasak Şehir, bugünkü salon daha geç"
  ],
  "fe-8": [
    "The Kangxi Emperor.jpg",
    "Çin · Qing hükümdarı Kangxi portresi"
  ],
  "fe-9": [
    "Chinese protestors march against the Treaty of Versailles (May 4, 1919).jpg",
    "Pekin, Çin · 4 Mayıs Hareketi, 1919"
  ],
  "fe-10": [
    "Shanghai skyline from the bund.jpg",
    "Şanghay, Çin · Çağdaş kent görünümü"
  ],
  "me-kent": [
    "Hammurabi.jpg",
    "Babil · Hammurabi Kanunları steli, MÖ 18. yy"
  ],
  "me-vahiy": [
    "Persepolis stairs of the Apadana relief.jpg",
    "Persepolis, İran · Ahameniş Apadana kabartması"
  ],
  "me-yorum": [
    "Ctesiphon.jpg",
    "Tizpon, Irak · Sasani döneminden Tâk-ı Kisrâ"
  ],
  "me-tercume": [
    "Samarra - Minaret of Malwiya.jpg",
    "Samarra, Irak · Abbâsî Malviye Minaresi, 9. yy"
  ],
  "me-akil": [
    "Jameh Mosque of isfahan.jpg",
    "İsfahan, İran · Cuma Camii ve Selçuklu dönemi mimari katmanları"
  ],
  "me-tasavvuf": [
    "MevlanaMuseum.jpg",
    "Konya · Mevlânâ Türbesi, 13. yy kökenli"
  ],
  "me-imparatorluk": [
    "Suleymaniye Mosque.jpg",
    "İstanbul · Süleymaniye Camii, 16. yy"
  ],
  "me-reform": [
    "Ottoman Parliament 1877.jpg",
    "İstanbul · İlk Osmanlı Meclisi, 1877"
  ],
  "me-ulus": [
    "70-a16.jpg",
    "Ankara · Atatürk Nutuk’u okurken, 1927"
  ],
  "me-elestiri": [
    "Edward Said and Daniel Barenboim in Sevilla, 2002 Crop.jpg",
    "Sevilla · Filistinli düşünür Edward Said, 2002"
  ]
};
 const payload=document.getElementById('fe-data');
 const map=payload ? JSON.parse(payload.textContent).map : null;
 function commonsArt(entry){
   if(!entry)return null;
   const [file,caption]=entry;
   return [fp(file),caption,commons+'File:'+encodeURIComponent(file)];
 }
 const periodArt=map?.periods.map(({id})=>commonsArt(regional[id]));
 const placeArt={
   'me-kent':[
     [/Mısır/u,['Egypt.Saqqara.DjosersPyramid.01.jpg','Sakkara, Mısır · Eski Krallık mirası, Coser Piramidi']]
   ],
   'fe-5':[
     [/Japonya/u,['Horyuji temple near Nara.jpg','Nara, Japonya · Hōryū-ji, erken Japon Budist mimarisi']],
     [/Kore/u,['Seokgatap.jpg','Gyeongju, Kore · Bulguksa, Birleşik Silla dönemi']]
   ]
 };
 const representativePlaces={
   'me-kent':/Mezopotamya|Irak/u,'me-vahiy':/İran/u,'me-yorum':/İran|Irak|Mezopotamya/u,
   'me-tercume':/Irak|Mezopotamya/u,'me-akil':/İran/u,'me-tasavvuf':/Anadolu|Türkiye/u,
   'me-imparatorluk':/Osmanlı|Anadolu|Türkiye/u,'me-reform':/Osmanlı|Anadolu|Türkiye/u,
   'me-ulus':/Türkiye|Anadolu/u,'me-elestiri':/Filistin/u
 };
 function regionalWorkArt(node,period,index){
   const title=node.querySelector('.t')?.textContent;
   const record=map.records.find(work=>work.period===period && work.title===title);
   if(title==='Ptahhotep’in Öğütleri' && period==='me-kent'){
     return commonsArt(['Papyrus Prisse 194 1.jpg','Mısır · Prisse Papirüsü’nde Ptahhotep’in Öğütleri']);
   }
   const place=record?.region;
   if(!place)return null;
   const local=placeArt[period]?.find(([pattern])=>pattern.test(place));
   if(local)return commonsArt(local[1]);
   const relevant=representativePlaces[period] ?? (period.startsWith('fe-') ? /Çin/u : /Hindistan|Hint altkıtası|Güney Asya/u);
   return relevant.test(place) ? periodArt[index] : null;
 }
 const west=[[fp('Parthenon from west.jpg'),'Atina · Antik Yunan'],[fp('Cicero Denounces Catiline in the Roman Senate by Cesare Maccari - 3.jpg'),'Roma · cumhuriyet ve yurttaşlık'],[fp('Meister von San Vitale in Ravenna 003.jpg'),'Ravenna · inanç ve Orta Çağ'],[fp('A view of Santa Maria del Fiore.jpg'),'Floransa · Rönesans'],[fp('Declaration of the Rights of Man and of the Citizen in 1789.jpg'),'Haklar · devrim ve egemenlik'],[fp('Glass; the interior of a factory with men at work. Engraving Wellcome V0024059EL.jpg'),'Sanayi · emek ve üretim'],[fp('Nietzsche1882.jpg'),'Nietzsche · modernitenin krizi'],[fp('Berlin-1945.jpg'),'1945 · yıkım ve anlam arayışı'],[fp('Daniel Kahneman (3283955327) (cropped).jpg'),'Kahneman · karar ve davranış'],[fp('John Berger-2009 (1).jpg'),'Berger · imge, temsil ve bakış']];
 const east=[[fp('Portrait of Konfucius, 18th century.jpg'),'Konfüçyüs · erdem ve toplumsal düzen'],[fp('Dschuang-Dsi-Schmetterlingstraum-Zhuangzi-Butterfly-Dream.jpg'),'Zhuangzi · doğa, yol ve uyum'],[fp('Gandhara Buddha (tnm).jpeg'),'Buda · benlik, acı ve kurtuluş'],[fp('Maqamat hariri.jpg'),'Bağdat · akıl, vahiy ve tercüme'],[fp('Whirling dervishes in Galata Mawlawi House, 1870.png'),'Tasavvuf · içsel tecrübe'],[fp('Bust of Ibn Khaldun (Casbah of Bejaia, Algeria) (cropped).jpg'),'İbn Haldun · toplum, devlet ve tarih'],[fp('Omoumi Mamalik Mahrousi Shahani. (General map of the protected countries. Ottoman Empire). Istanbul. Matbaa-i Amire. 1312 (IA dr omoumi-mamalik-mahrousi-shahani-general-map-of-the-protected-countries-o-13186000).jpg'),'Matbaa · teknoloji ve modernleşme'],[fp('Rabindranath Tagore in 1909.jpg'),'Tagore · modernlik ve kimlik'],[fp('Edward Said and Daniel Barenboim in Sevilla, 2002 Crop.jpg'),'Said · temsil ve sömürge sonrası düşünce'],[fp('Shanghai skyline from the bund.jpg'),'Çok merkezli dünya · küresel düşünce']];
 function isCompare(){return document.getElementById('compareBtn')?.classList.contains('active')||new URLSearchParams(location.search).get('katman')==='karsilastir'}
 function current(){return periodArt ?? (document.getElementById('eastBtn')?.classList.contains('active')?east:west)}
 function imgMarkup(d,caption){return '<img loading="lazy" src="'+d[0]+'" alt="" onerror="this.closest(\'.period-media,.story2500-media,.editorial-detail-media\')?.classList.add(\'media-error\')">'+(caption?'<span>'+d[1]+'</span>':'')}
 function decoratePeriods(){const box=document.getElementById('periods');if(!box||isCompare())return;const data=current();[...box.querySelectorAll('.period')].forEach((card,i)=>{const d=data[i];if(!d)return;let m=card.querySelector('.period-media');if(m?.dataset.key===d[0])return;if(m)m.remove();m=document.createElement('div');m.className='period-media';m.dataset.key=d[0];m.innerHTML=imgMarkup(d,true);card.prepend(m)})}
 function decorateStory(){if(isCompare()||document.querySelector('.story2500-compare'))return;const data=current();document.querySelectorAll('.story2500-step').forEach((card,i)=>{const d=data[i];if(!d)return;let media=card.querySelector('.story2500-media');if(media?.dataset.key===d[0])return;if(media){media.remove();const body=card.querySelector('.story2500-body');if(body){while(body.firstChild)card.appendChild(body.firstChild);body.remove()}}media=document.createElement('div');media.className='story2500-media';media.dataset.key=d[0];media.innerHTML=imgMarkup(d,false);const wrap=document.createElement('div');wrap.className='story2500-body';while(card.firstChild)wrap.appendChild(card.firstChild);card.append(media,wrap)})}
 document.addEventListener('atlas-work-opened',event=>{
   const {panel,key}=event.detail;
   const node=document.querySelector('#map .node[data-eser="'+CSS.escape(key)+'"]');
   const index=node?.dataset.periodIndex;
   const period=map?.periods[Number(index)]?.id;
   const image=period ? regionalWorkArt(node,period,Number(index)) : map ? null : current()[Number(index)];
   if(!image)return;
   const media=document.createElement('div');
   media.className='editorial-detail-media';
   media.dataset.periodId=map?.periods[Number(index)]?.id ?? 'west-'+index;
   media.innerHTML=imgMarkup(image,true);
   const photo=media.querySelector('img');
   photo.loading='eager';
   photo.addEventListener('error',()=>media.remove(),{once:true});
   const caption=media.querySelector('span');
   if(image[2]){
     const source=document.createElement('a');
     source.href=image[2];
     source.target='_blank';
     source.rel='noopener';
     source.style.color='inherit';
     source.textContent=(image===periodArt?.[Number(index)] ? 'Dönemden · ' : '')+image[1];
     source.title='Görsel kaynağı ve lisansı';
     caption.replaceChildren(source);
   }
   panel.prepend(media);
 });
 let queued=false;const refresh=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;decoratePeriods();decorateStory()})};
 const obs=new MutationObserver(refresh);function init(){if(!document.getElementById('periods'))return requestAnimationFrame(init);refresh();obs.observe(document.body,{childList:true,subtree:true});document.getElementById('westBtn')?.addEventListener('click',()=>setTimeout(refresh,140));document.getElementById('eastBtn')?.addEventListener('click',()=>setTimeout(refresh,140));document.addEventListener('click',e=>{if(e.target.closest('#compareBtn'))setTimeout(refresh,100)},true)}init();
})();