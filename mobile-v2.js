(async function(){if(!matchMedia('(max-width:700px)').matches)return;const atlas=window.atlasMapConfig;if(!atlas)document.body.classList.add('m2-active');const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const civilizationLinks=document.querySelector('header .civilizations')?.outerHTML || '';const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X'];let western=atlas?.western ?? await fetch('./data/western.json').then(r=>r.json());const app=document.createElement('div');app.id='m2App';document.body.prepend(app);const bottom=document.createElement('nav');bottom.className='m2-bottom';bottom.innerHTML='<button class="m2-nav active" data-tab="atlas"><i>⌂</i>Atlas</button><button class="m2-nav" data-tab="discover"><i>✦</i>Keşfet</button><button class="m2-nav" data-tab="routes"><i>↝</i>Rotalar</button><button class="m2-nav" data-tab="me"><i>◎</i>Benim Atlasım</button>';document.body.appendChild(bottom);const returnButton=document.createElement('button');
returnButton.type='button';
returnButton.className='m2-return';
returnButton.textContent='← Mobil liste';
returnButton.onclick=()=>{tab('atlas');app.querySelector('#m2Desktop')?.focus({preventScroll:true});};
document.body.appendChild(returnButton);
await new Promise(ok=>{let n=0,f=()=>document.querySelector('.node[data-eser]')||n++>120?ok():setTimeout(f,50);f()});if(atlas)document.body.classList.add('m2-active');
const layerMenu = document.querySelector('#atlasLayers')?.cloneNode(true);
layerMenu?.removeAttribute('id');
const layerClasses = {music: 'Muzik', architecture: 'Mimari', literature: 'Roman'};
const layerPeriods = {philosophy: western};
Object.entries(layerClasses).forEach(([layer, tier]) => {
  const periods = western.map(period => ({...period, eserler: []}));
  document.querySelectorAll('.tier-' + tier + '[data-layer-period]').forEach(card => {
    const period = periods[Number(card.dataset.layerPeriod)];
    if (!period) return;
    period.eserler.push({
      key: card.dataset.eser,
      eser: card.querySelector('.t').textContent,
      yazar: card.querySelector('.s').textContent,
      kategori: layerMenu?.querySelector('[data-atlas-layer="' + layer + '"]')?.textContent
    });
  });
  layerPeriods[layer] = periods;
});
let activeLayer = 'philosophy';
const periods = () => layerPeriods[activeLayer];
const node=e=>document.querySelector('.node[data-eser="'+CSS.escape(e)+'"]'),read=e=>node(e)?.classList.contains('read'),total=()=>periods().reduce((a,p)=>a+p.eserler.length,0),count=()=>periods().reduce((a,p)=>a+p.eserler.filter(x=>read(x.key ?? x.eser)).length,0);function card(b){const key=b.key ?? b.eser;let n=node(key),why=n?.querySelector('.why')?.textContent?.trim()||'',r=read(key);return `<article class="m2-book ${r?'is-read':''}"><div class="m2-book-head"><div><div class="m2-book-title">${esc(b.eser)}</div><div class="m2-author">${esc(b.yazar)}</div></div><span class="m2-tag">${esc((b.kategori||'Felsefe').slice(0,3).toUpperCase())}</span></div>${why?`<div class="m2-why">${esc(why)}</div>`:''}<div class="m2-actions"><button class="m2-check" data-read="${esc(key)}" aria-pressed="${r}">${r?'✓ Okundu':'○ Okudum'}</button><button class="m2-note" data-note="${esc(key)}">Not al</button><button class="m2-detail" data-detail="${esc(key)}">Detay →</button></div></article>`}function render(q=''){q=q.trim().toLocaleLowerCase('tr');let sec='';periods().forEach((p,i)=>{let books=p.eserler.filter(b=>!q||(b.eser+' '+b.yazar).toLocaleLowerCase('tr').includes(q));if(!books.length)return;sec+=`<details class="m2-era" ${q?'open':''}><summary><span class="m2-num">${roman[i]}</span><span><span class="m2-era-title">${esc(p.donem.replace(/^[IVX]+\.\s*/,''))}</span><span class="m2-era-meta">${esc(p.altbaslik)} · ${books.length} eser</span></span><span class="m2-chevron">›</span></summary><div class="m2-books">${books.map(card).join('')}</div></details>`});const existingContent=app.querySelector('.m2-content');if(!existingContent)app.innerHTML=`<div class="m2-top"><div class="m2-brandrow"><div class="m2-brand">Düşünce Atlası</div><button class="m2-desktop" id="m2Desktop">Masaüstü harita ↗</button></div>${civilizationLinks}${layerMenu?.outerHTML ?? ''}<input class="m2-search" id="m2Search" placeholder="Eser veya yazar ara…" value="${esc(q)}"><div class="m2-progress"><span>${esc(atlas?.label ?? 'Batı düşüncesi')}</span><b>${count()} / ${total()} okundu</b></div></div><main class="m2-content"><div class="m2-intro">Bir dönemi aç, eserleri sırayla incele. Okuma durumun masaüstü haritayla aynı tutulur.</div>${sec||'<div class="m2-empty">Eşleşen eser bulunamadı.</div>'}</main>`;if(existingContent){
  existingContent.innerHTML=sec||'<div class="m2-empty">Eşleşen eser bulunamadı.</div>';
  app.querySelector('.m2-progress b').textContent=count()+' / '+total()+' okundu';
}
const search=app.querySelector('#m2Search');
search.oninput=()=>render(search.value);
app.querySelectorAll('[data-atlas-layer]').forEach(button => {
  button.setAttribute('aria-pressed', String(button.dataset.atlasLayer === activeLayer));
  button.onclick = () => {
    if (activeLayer === button.dataset.atlasLayer) return;
    activeLayer = button.dataset.atlasLayer;
    render(search.value);
    window.scrollTo(0, 0);
  };
});
app.querySelector('#m2Desktop').onclick=()=>{document.body.classList.add('m2-desktop-mode');scrollTo(0,0)};app.querySelectorAll('[data-read]').forEach(b=>b.onclick=()=>{let c=node(b.dataset.read)?.querySelector('.chk');if(c){c.click();setTimeout(()=>render(app.querySelector('#m2Search')?.value||''),80)}});app.querySelectorAll('[data-note]').forEach(b=>b.onclick=()=>node(b.dataset.note)?.querySelector('.note-btn')?.click());app.querySelectorAll('[data-detail]').forEach(b=>b.onclick=()=>node(b.dataset.detail)?.querySelector('.t')?.click())}function find(label){return [...document.querySelectorAll('#navBody button')].find(b=>b.textContent.trim().toLocaleLowerCase('tr').includes(label.toLocaleLowerCase('tr')))}function trigger(label){document.querySelector('.m2-sheet-bg')?.remove();let b=find(label);if(b){b.click();return true}return false}function sheet(title,desc,items){document.querySelector('.m2-sheet-bg')?.remove();let bg=document.createElement('div');bg.className='m2-sheet-bg';bg.innerHTML=`<div class="m2-sheet"><div class="m2-grab"></div><h2>${esc(title)}</h2><p>${esc(desc)}</p><div class="m2-sheet-grid">${items.map(x=>`<button class="m2-sheet-btn ${x.w?'wide':''}" data-f="${esc(x.f)}" ${x.map?'data-map':''}>${esc(x.l)}</button>`).join('')}</div></div>`;document.body.appendChild(bg);bg.onclick=e=>e.target===bg&&bg.remove();bg.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{if(b.hasAttribute('data-map')&&find(b.dataset.f))document.body.classList.add('m2-desktop-mode');trigger(b.dataset.f)})}function tab(t){bottom.querySelectorAll('.m2-nav').forEach(b=>b.classList.toggle('active',b.dataset.tab===t));if(t==='atlas'){document.querySelector('.m2-sheet-bg')?.remove();document.body.classList.remove('m2-desktop-mode')}if(t==='discover')sheet('Keşfet','Bir soru, karşılaştırma veya zaman bağlamıyla ilerle.',(atlas?[{l:'✦ Soruyla keşfet',f:'Soruyla keşfet',w:1},{l:'¶ Dönem hikâyeleri',f:'Dönem hikâyeleri'},{l:'▧ Görsel Atlas',f:'Görsel Atlas'},{l:'⇄ Doğu × Batı',f:'Doğu × Batı'},{l:'◫ Aynı anda dünyada',f:'Aynı anda dünyada'},{l:'↔ Bağlantı lejandı',f:'Bağlantı lejandı',w:1}]:[{l:'✦ Soruyla keşfet',f:'Soruyla keşfet',w:1},{l:'¶ Dönem hikâyeleri',f:'Dönem hikâyeleri'},{l:'▧ Görsel Atlas',f:'Görsel Atlas'},{l:'⇄ Doğu × Batı',f:'Doğu × Batı'},{l:'◫ Aynı anda dünyada',f:'Aynı anda dünyada'},{l:'↔ Bağlantı lejandı',f:'Bağlantı lejandı',w:1}]));if(t==='routes')sheet('Rotalar','Hazır rota seç veya iki eser arasında yol kur.',(atlas?[{l:'Temel Rota',f:'Temel Rota',map:true},...atlas.ideas.map(({label})=>({l:label,f:label,map:true})),{l:'↝ X → Y düşünce yolu',f:'X → Y düşünce yolu',w:1}]:[{l:'Temel Rota',f:'Temel Rota',map:true},{l:'Batı Düşüncesi',f:'Batı Düşüncesi',map:true},{l:'İktidarın Tarihi',f:'İktidarın Tarihi',map:true},{l:'İyi Yaşam Rotası',f:'İyi Yaşam Rotası',map:true},{l:'Modern İnsan Rotası',f:'Modern İnsan Rotası',map:true},{l:'↝ X → Y düşünce yolu',f:'X → Y düşünce yolu',w:1}]));if(t==='me')trigger('Kişisel Atlas')}bottom.querySelectorAll('.m2-nav').forEach(b=>b.onclick=()=>tab(b.dataset.tab));render()})();