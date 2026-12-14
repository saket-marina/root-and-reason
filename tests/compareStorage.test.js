import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { COMPARE_TRAY_KEY, getCompareTray, saveCompareTray } from '../src/data/compareStorage.js';

const originalStorage = globalThis.localStorage;
let values;

beforeEach(() => {
  values = new Map();
  globalThis.localStorage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
});

afterEach(() => {
  globalThis.localStorage = originalStorage;
});

test('tray selections survive a fresh read', () => {
  assert.equal(saveCompareTray(['flaxseed', 'green-kiwifruit']), true);
  assert.deepEqual(getCompareTray(), ['flaxseed', 'green-kiwifruit']);
});

test('removing all selections stays empty on the next read', () => {
  saveCompareTray(['flaxseed', 'prunes']);
  assert.equal(saveCompareTray([]), true);
  assert.deepEqual(getCompareTray(), []);
});

test('a stored tray cannot restore duplicate, malformed, or more than four IDs', () => {
  values.set(COMPARE_TRAY_KEY, JSON.stringify([
    'flaxseed', 'flaxseed', null, 4, {}, '', 'bad id',
    'green-kiwifruit', 'prunes', 'psyllium-husk', 'senna',
  ]));
  assert.deepEqual(getCompareTray(), ['flaxseed', 'green-kiwifruit', 'prunes', 'psyllium-husk']);
});

test('missing, corrupt, and non-array values recover as an empty tray', () => {
  assert.deepEqual(getCompareTray(), []);
  for (const value of ['{broken', 'null', '{}', '42']) {
    values.set(COMPARE_TRAY_KEY, value);
    assert.deepEqual(getCompareTray(), []);
  }
});

test('blocked storage does not crash and failed writes preserve the stored tray', () => {
  saveCompareTray(['flaxseed']);
  localStorage.setItem = () => { throw new Error('Storage full'); };
  assert.equal(saveCompareTray(['prunes']), false);
  assert.deepEqual(getCompareTray(), ['flaxseed']);
  localStorage.getItem = () => { throw new Error('Storage blocked'); };
  assert.deepEqual(getCompareTray(), []);
});

test('tray changes leave the Shelf and disclaimer untouched', () => {
  values.set('remedyShelf', '{"savedRemedies":["prunes"],"savedComparisons":[]}');
  values.set('rr-disclaimer-accepted', 'true');
  saveCompareTray(['flaxseed']);
  saveCompareTray([]);
  assert.equal(values.get('remedyShelf'), '{"savedRemedies":["prunes"],"savedComparisons":[]}');
  assert.equal(values.get('rr-disclaimer-accepted'), 'true');
});
