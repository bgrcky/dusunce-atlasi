const sections = {
  read: 'okuma-durumu',
  notes: 'notlar',
  goal: 'hedef',
  dates: 'okuma-tarihleri'
};

export const atlasRegions = Object.freeze({
  west: { label: 'Batı', path: '/harita.html', prefix: '' },
  'far-east': { label: 'Uzak Doğu', path: '/atlas-v2/', prefix: 'atlas-v2-fe:' },
  india: { label: 'Hindistan', path: '/hindistan/', prefix: 'atlas-india:' },
  'middle-east': { label: 'Orta Doğu', path: '/ortadogu/', prefix: 'atlas-middle-east:' }
});

const plainObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const missing = Symbol('missing');
const entry = (record, key) => Object.hasOwn(record, key) ? record[key] : missing;
const emptySnapshot = () => Object.fromEntries(Object.keys(sections).map(section => [section, {}]));

function equal(left, right) {
  if (left === right) return true;
  if (Array.isArray(left) || Array.isArray(right)) {
    return Array.isArray(left) && Array.isArray(right) && left.length === right.length &&
      left.every((value, index) => equal(value, right[index]));
  }
  if (!plainObject(left) || !plainObject(right)) return false;
  const keys = Object.keys(left);
  return keys.length === Object.keys(right).length && keys.every(key => equal(left[key], entry(right, key)));
}

function validateSnapshot(snapshot) {
  if (!plainObject(snapshot) || !Object.keys(sections).every(section => plainObject(snapshot[section]))) {
    throw new Error('Okuma kaydının biçimi geçersiz.');
  }
  return snapshot;
}

export function mergeProgress(local, cloud, base = emptySnapshot(), choice) {
  for (const snapshot of [local, cloud, base]) validateSnapshot(snapshot);
  const conflicts = [];
  const data = emptySnapshot();
  for (const section of Object.keys(sections)) {
    const keys = new Set([...Object.keys(local[section]), ...Object.keys(cloud[section]), ...Object.keys(base[section])]);
    const merged = [];
    for (const key of keys) {
      const before = entry(base[section], key);
      const here = entry(local[section], key);
      const there = entry(cloud[section], key);
      let value;
      if (equal(here, there) || equal(there, before)) value = here;
      else if (equal(here, before)) value = there;
      else {
        conflicts.push({ section, key });
        value = choice === 'cloud' ? there : here;
      }
      if (value !== missing) merged.push([key, value]);
    }
    data[section] = Object.fromEntries(merged);
  }
  return { data, conflicts };
}

function commitLocal(storage, changes) {
  const previous = changes.map(([key]) => [key, storage.getItem(key)]);
  try {
    for (const [key, value] of changes) storage.setItem(key, value);
  } catch (error) {
    for (const [key, value] of previous) {
      if (value === null) storage.removeItem(key);
      else storage.setItem(key, value);
    }
    throw error;
  }
}

export async function syncAtlasProgress({ atlas, accountId, storage, transport, resolution }) {
  if (!Object.hasOwn(atlasRegions, atlas) || !accountId) throw new Error('Atlas veya oturum bulunamadı.');
  const { prefix } = atlasRegions[atlas];
  const entries = Object.entries(sections);
  const readLocal = () => validateSnapshot(Object.fromEntries(entries.map(([section, suffix]) =>
    [section, JSON.parse(storage.getItem(prefix + suffix) ?? '{}')])));
  const ownerKey = 'atlas-account-owner:' + atlas;
  const owner = storage.getItem(ownerKey);
  if (owner && owner !== accountId) return { status: 'different-account' };

  const baseKey = 'atlas-account-base:' + accountId + ':' + atlas;
  const base = JSON.parse(storage.getItem(baseKey) ?? 'null') ?? emptySnapshot();
  const local = readLocal();
  const remote = await transport.read(atlas);
  if (remote && !Number.isSafeInteger(remote.version)) throw new Error('Bulut sürümü geçersiz.');
  const cloud = remote ? validateSnapshot(remote.data) : emptySnapshot();
  const choice = resolution?.version === (remote?.version ?? null) &&
    equal(resolution?.local, local) && ['local', 'cloud'].includes(resolution?.choice)
    ? resolution.choice : undefined;
  const { data, conflicts } = mergeProgress(local, cloud, base, choice);
  if (conflicts.length && !choice) {
    return { status: 'conflict', conflicts, version: remote?.version ?? null, local };
  }
  if (!equal(readLocal(), local)) return { status: 'local-changed' };

  if (!remote || !equal(cloud, data)) {
    const saved = remote
      ? await transport.update(atlas, remote.version, data)
      : await transport.create(atlas, data);
    if (!saved) return { status: 'cloud-changed' };
  }

  if (!equal(readLocal(), local)) return { status: 'local-changed' };
  commitLocal(storage, [
    ...entries.map(([section, suffix]) => [prefix + suffix, JSON.stringify(data[section])]),
    [baseKey, JSON.stringify(data)],
    [ownerKey, accountId]
  ]);
  return { status: 'synced' };
}
