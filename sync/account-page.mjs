import { atlasRegions, createSupabaseProgressTransport, syncAtlasProgress } from './account-progress.mjs';

// Set these to the selected Supabase project URL and publishable key after
// the migration and email-code flow have been verified in that project.
const projectUrl = '';
const publishableKey = '';

const byId = id => document.getElementById(id);
const status = byId('status');
const atlasPicker = byId('atlas');
const atlasLink = byId('atlas-link');
const requestForm = byId('request-code');
const verifyForm = byId('verify-code');
const controls = byId('sync-controls');
const resolutionPanel = byId('resolution');
const sectionNames = { read: 'Okuma durumu', notes: 'Not', goal: 'Hedef', dates: 'Okuma tarihi' };
let pendingEmail = '';
let conflict;
let busy = false;
let client;
let makeClient;

for (const [value, region] of Object.entries(atlasRegions)) atlasPicker.add(new Option(region.label, value));
const requestedAtlas = new URLSearchParams(location.search).get('atlas');
atlasPicker.value = Object.hasOwn(atlasRegions, requestedAtlas) ? requestedAtlas : 'west';

function updateRegion() {
  const region = atlasRegions[atlasPicker.value];
  atlasLink.href = region.path;
  atlasLink.textContent = region.label + ' Atlası’na dön';
  resolutionPanel.hidden = true;
  conflict = undefined;
}
updateRegion();
atlasPicker.addEventListener('change', () => {
  updateRegion();
  status.textContent = '';
});

function showAccount(user) {
  requestForm.hidden = Boolean(user);
  verifyForm.hidden = true;
  controls.hidden = !user;
  byId('account').textContent = user?.email ?? '';
  resolutionPanel.hidden = true;
  conflict = undefined;
}

async function run(action, errorMessage) {
  if (busy) return;
  busy = true;
  const interactive = [...document.querySelectorAll('button, input, select')];
  for (const element of interactive) element.disabled = true;
  try {
    await action();
  } catch {
    status.textContent = errorMessage;
  } finally {
    for (const element of interactive) element.disabled = false;
    busy = false;
  }
}

async function synchronize(choice) {
  const atlas = atlasPicker.value;
  const decision = conflict ? { ...conflict, choice } : undefined;
  resolutionPanel.hidden = true;
  status.textContent = 'Eşitleniyor…';
  const { data: sessionData, error: sessionError } = await client.auth.getSession();
  if (sessionError) throw sessionError;
  const token = sessionData.session?.access_token;
  if (!token) {
    showAccount(null);
    status.textContent = 'Devam etmek için yeniden giriş yap.';
    return;
  }
  const { data: userData, error } = await client.auth.getUser(token);
  if (error) throw error;

  // Every database call in this operation uses the same verified session.
  const database = makeClient(projectUrl, publishableKey, { accessToken: async () => token });
  const options = {
    atlas,
    accountId: userData.user.id,
    storage: localStorage,
    transport: createSupabaseProgressTransport(database),
    resolution: decision
  };
  const result = navigator.locks
    ? await navigator.locks.request('atlas-account-sync:' + atlas, () => syncAtlasProgress(options))
    : await syncAtlasProgress(options);
  if (result.status === 'conflict') {
    conflict = result;
    const rows = result.conflicts.map(({section, key}) => {
      const row = document.createElement('li');
      row.textContent = sectionNames[section] + (section === 'goal' ? '' : ' · ' + key);
      return row;
    });
    byId('conflicts').replaceChildren(...rows);
    status.textContent = 'Çakışan kayıt sayısı: ' + rows.length;
    resolutionPanel.hidden = false;
    return;
  }
  conflict = undefined;
  status.textContent = {
    synced: atlasRegions[atlas].label + ' Atlası eşitlendi.',
    'different-account': 'Bu tarayıcıdaki atlas kayıtları başka bir hesaba bağlı.',
    'local-changed': 'Bu cihazdaki kayıtlar eşitleme sırasında değişti. Yeniden eşitle.',
    'cloud-changed': 'Bulut kaydı başka bir cihazda değişti. Yeniden eşitle.'
  }[result.status];
}

if (projectUrl && publishableKey) {
  try {
    // Use the browser SDK through a versioned dependency.
    const sdk = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm');
    makeClient = sdk.createClient;
    client = makeClient(projectUrl, publishableKey, { auth: { detectSessionInUrl: false } });
    const { data } = await client.auth.getSession();
    showAccount(data.session?.user);
    status.textContent = '';
  } catch {
    status.textContent = 'Bulut bağlantısı kurulamadı. Sayfayı yenileyip tekrar dene.';
  }
} else {
  status.textContent = 'Bulut eşitlemesi bu ortamda henüz etkinleştirilmedi.';
}

requestForm.addEventListener('submit', event => {
  event.preventDefault();
  run(async () => {
    const email = byId('email').value.trim();
    const { error } = await client.auth.signInWithOtp({ email, options: { shouldCreateUser: false } });
    if (error) throw error;
    pendingEmail = email;
    verifyForm.hidden = false;
    status.textContent = 'E-postandaki giriş kodunu yaz.';
  }, 'Kod gönderilemedi. Adresi kontrol edip tekrar dene.');
});

verifyForm.addEventListener('submit', event => {
  event.preventDefault();
  run(async () => {
    const { data, error } = await client.auth.verifyOtp({
      email: pendingEmail, token: byId('token').value.trim(), type: 'email'
    });
    if (error) throw error;
    verifyForm.reset();
    showAccount(data.user);
    status.textContent = 'Giriş yapıldı.';
  }, 'Giriş kodu doğrulanamadı. Kodu kontrol et veya yeni kod iste.');
});

byId('sync').onclick = () => run(() => synchronize(), 'Eşitleme tamamlanamadı. Bağlantıyı kontrol edip tekrar dene.');
byId('choose-local').onclick = () => run(() => synchronize('local'), 'Eşitleme tamamlanamadı. Tekrar dene.');
byId('choose-cloud').onclick = () => run(() => synchronize('cloud'), 'Eşitleme tamamlanamadı. Tekrar dene.');
byId('sign-out').onclick = () => run(async () => {
  const { error } = await client.auth.signOut({ scope: 'local' });
  if (error) throw error;
  showAccount(null);
  status.textContent = 'Çıkış yapıldı.';
}, 'Çıkış yapılamadı. Tekrar dene.');
