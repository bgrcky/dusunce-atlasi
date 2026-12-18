import { atlasRegions, syncAtlasProgress } from './account-progress.mjs';

const projectUrl = 'https://vtyaktxbcudjopbankdj.supabase.co';
const publishableKey = 'sb_publishable_N8PhQal2eSK742Q5s2ARJQ_YgnS96HO';
const byId = id => document.getElementById(id);
const status = byId('status');
const picker = byId('atlas');
const input = byId('sync-code');
const controls = byId('sync-controls');
const resolutionPanel = byId('resolution');
const sectionNames = { read: 'Okuma durumu', notes: 'Not', goal: 'Hedef', dates: 'Okuma tarihi' };
const storageKey = 'atlas-unified-sync-code';
const hex = bytes => Array.from(bytes, n => n.toString(16).padStart(2, '0')).join('');
let code = localStorage.getItem(storageKey) ?? '';
let conflict;
let busy = false;

for (const [id, region] of Object.entries(atlasRegions)) picker.add(new Option(region.label, id));
const requested = new URLSearchParams(location.search).get('atlas');
picker.value = Object.hasOwn(atlasRegions, requested) ? requested : 'west';

function clearConflict() {
  conflict = undefined;
  resolutionPanel.hidden = true;
}

function updateRegion() {
  const region = atlasRegions[picker.value];
  byId('atlas-link').href = region.path;
  byId('atlas-link').textContent = region.label + ' Atlası’na dön';
  clearConflict();
}
updateRegion();
picker.onchange = () => { updateRegion(); status.textContent = ''; };

function setCode(value) {
  code = value;
  input.value = value;
  controls.hidden = !value;
  clearConflict();
}
setCode(code);
status.textContent = code ? 'Senkron kodu bu cihazda kayıtlı.' : '';

async function rpc(name, body) {
  const response = await fetch(projectUrl + '/rest/v1/rpc/' + name, {
    method: 'POST',
    headers: { apikey: publishableKey, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store'
  });
  if (!response.ok) throw new Error('Bulut bağlantısı kurulamadı.');
  return (await response.json())[0] ?? null;
}

function transportFor(secret) {
  const save = (atlas, version, data) => rpc('save_atlas_code_progress', {
    p_code: secret, p_atlas: atlas, p_expected_version: version, p_data: data
  });
  return {
    read: atlas => rpc('read_atlas_code_progress', {p_code: secret, p_atlas: atlas}),
    create: (atlas, data) => save(atlas, 0, data),
    update: save
  };
}

async function synchronize(choice) {
  if (busy || !code) return;
  busy = true;
  const interactive = [...document.querySelectorAll('button, input, select')];
  interactive.forEach(element => { element.disabled = true; });
  const decision = conflict ? { ...conflict, choice } : undefined;
  resolutionPanel.hidden = true;
  status.textContent = 'Eşitleniyor…';
  try {
    const atlas = picker.value;
    const fingerprint = hex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code))));
    const options = { atlas, accountId: fingerprint, storage: localStorage,
      transport: transportFor(code), resolution: decision };
    const run = () => syncAtlasProgress(options);
    const result = navigator.locks ? await navigator.locks.request('atlas-account-sync:' + atlas, run) : await run();
    if (result.status === 'conflict') {
      conflict = result;
      byId('conflicts').replaceChildren(...result.conflicts.map(({section,key}) => {
        const row = document.createElement('li');
        row.textContent = sectionNames[section] + (section === 'goal' ? '' : ' · ' + key);
        return row;
      }));
      resolutionPanel.hidden = false;
      status.textContent = 'Çakışan kayıt sayısı: ' + result.conflicts.length;
      return;
    }
    clearConflict();
    status.textContent = {
      synced: atlasRegions[atlas].label + ' Atlası eşitlendi.',
      'different-account': 'Bu atlasın kayıtları başka bir senkron koduna bağlı. Önceki kodu gir.',
      'local-changed': 'Bu cihazdaki kayıtlar değişti. Yeniden eşitle.',
      'cloud-changed': 'Bulut kaydı değişti. Yeniden eşitle.'
    }[result.status];
  } catch {
    status.textContent = 'Eşitleme tamamlanamadı. Bağlantıyı kontrol edip tekrar dene.';
  } finally {
    interactive.forEach(element => { element.disabled = false; });
    busy = false;
  }
}

byId('code-form').onsubmit = event => {
  event.preventDefault();
  const value = input.value.trim().toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(value)) {
    status.textContent = '64 karakterli senkron kodunu gir veya yeni bir kod oluştur.';
    return;
  }
  localStorage.setItem(storageKey, value);
  setCode(value);
  status.textContent = 'Kod kayıtlı. Atlası seçip Şimdi eşitle’ye bas.';
};
byId('generate-code').onclick = () => {
  if (code) {
    status.textContent = 'Yeni kod oluşturmak için önce bu cihazdaki kodu unut.';
    return;
  }
  input.value = hex(crypto.getRandomValues(new Uint8Array(32)));
  status.textContent = 'Kodu kopyalayıp sakla ve Kodu kullan’a bas.';
};
byId('copy-code').onclick = async () => {
  try {
    await navigator.clipboard.writeText(input.value);
    status.textContent = 'Kod kopyalandı. Bu kod kayıtlarına erişim sağlar.';
  } catch {
    input.type = 'text';
    input.select();
    status.textContent = 'Seçili kodu kopyala.';
  }
};
byId('sign-out').onclick = () => {
  localStorage.removeItem(storageKey);
  setCode('');
  status.textContent = 'Kod bu cihazdan kaldırıldı. Atlasa tekrar bağlanmak için aynı kodu gir.';
};
byId('sync').onclick = () => synchronize();
byId('choose-local').onclick = () => synchronize('local');
byId('choose-cloud').onclick = () => synchronize('cloud');
