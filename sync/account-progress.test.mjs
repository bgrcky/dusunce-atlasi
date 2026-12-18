import assert from 'node:assert/strict';
import { mergeProgress, syncAtlasProgress } from './account-progress.mjs';

const snapshot = (notes = {}) => ({ read: {}, notes, goal: {}, dates: {} });
const storage = (notes = {}) => {
  const values = new Map([['atlas-india:notlar', JSON.stringify(notes)]]);
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key)
  };
};

assert.deepEqual(mergeProgress(snapshot({ A: 'yerel' }), snapshot({ B: 'bulut' })).data.notes, {
  A: 'yerel', B: 'bulut'
});
assert.deepEqual(mergeProgress(snapshot(), snapshot({A:'eski', B:'yeni'}), snapshot({A:'eski'})).data.notes, {
  B:'yeni'
});

let row;
let version = 0;
const transport = {
  async read() { return row; },
  async create(_atlas, data) { return row = { data, version: ++version }; },
  async update(_atlas, expected, data) {
    if (expected !== version) return null;
    return row = { data, version: ++version };
  }
};

const first = { atlas: 'india', accountId: 'reader', storage: storage({ A:'bir' }), transport };
const second = { ...first, storage: storage() };
assert.equal((await syncAtlasProgress(first)).status,'synced');
assert.equal((await syncAtlasProgress(second)).status,'synced');
assert.deepEqual(JSON.parse(second.storage.getItem('atlas-india:notlar')), { A:'bir' });

first.storage.setItem('atlas-india:notlar', JSON.stringify({ A:'iki' }));
second.storage.setItem('atlas-india:notlar', JSON.stringify({ A:'üç' }));
await syncAtlasProgress(first);
const conflict = await syncAtlasProgress(second);
assert.equal(conflict.status, 'conflict');
assert.equal(row.data.notes.A, 'iki');
assert.deepEqual(JSON.parse(second.storage.getItem('atlas-india:notlar')), { A:'üç' });
assert.equal((await syncAtlasProgress({...second, resolution:{...conflict, choice:'cloud'}})).status,'synced');
assert.equal(JSON.parse(second.storage.getItem('atlas-india:notlar')).A, 'iki');

assert.equal((await syncAtlasProgress({...second, accountId:'other'})).status,'different-account');

second.storage.setItem('atlas-india:notlar','{"A":"dört"}');
const race = {...transport, async update() { return null; }};
assert.equal((await syncAtlasProgress({...second,transport:race})).status,'cloud-changed');
assert.equal(row.data.notes.A,'iki');
assert.equal(JSON.parse(second.storage.getItem('atlas-india:notlar')).A,'dört');
await assert.rejects(syncAtlasProgress({...second,transport:{...transport,async read(){throw Error('offline');}}}));
assert.equal(JSON.parse(second.storage.getItem('atlas-india:notlar')).A,'dört');
console.log('Verified first upload, second device, disjoint merge, deletion, conflict resolution, account isolation, concurrent write, offline preservation');
