// @ts-check

import { test } from 'node:test';
import assert from 'assert/strict';

import { execSync } from 'child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const options = { encoding: 'utf8', cwd: path.join(__dirname, '..') };
const result1 = execSync(
  'node bin/users.js __fixtures__/data1.json',
  // @ts-ignore
  options,
);
const result2 = execSync(
  'node bin/users.js __fixtures__/data2.json',
  // @ts-ignore
  options,
);
const rows1 = result1.trim().split('\n');
const rows2 = result2.trim().split('\n');

test('step1', () => {
  assert.strictEqual(rows1[0], 'Пользователи: John, Alice, Michael, Sophia, Olivia, Daniel, Bob, Kate, Henry, Samuel');
  assert.strictEqual(rows2[0], 'Пользователи: Sophia, Oliver, Emma, William, Ava, Liam, Isabella, Mia, James, Charlotte');
});

test('step2', () => {
  assert.strictEqual(rows1[1], 'Пользователи после 30 лет: Alice, Sophia, Olivia, Bob, Henry, Samuel');
  assert.strictEqual(rows2[1], 'Пользователи после 30 лет: Oliver, William, Ava, James, Charlotte');
});

test('step3', () => {
  assert.strictEqual(rows1[2], 'Лайки и имя пользователя: Daniel: 12, Samuel: 27, Michael: 35, Alice: 41, Sophia: 48, John: 57, Bob: 64, Kate: 69, Olivia: 80, Henry: 92');
  assert.strictEqual(rows2[2], 'Лайки и имя пользователя: Liam: 19, Charlotte: 32, Emma: 36, William: 44, Oliver: 51, Sophia: 63, Isabella: 68, Mia: 73, Ava: 77, James: 88');
});

test('step4', () => {
  assert.strictEqual(rows1[3], 'Ru пользователи: { id: 2, name: Alice }, { id: 4, name: Sophia }, { id: 5, name: Olivia }, { id: 9, name: Henry }');
  assert.strictEqual(rows2[3], 'Ru пользователи: { id: 2, name: Oliver }, { id: 5, name: Ava }');
});

test('step5', () => {
  assert.strictEqual(rows1[4], 'Уникальные названия ресторанов в Токио: Restaurant A, Restaurant B, Restaurant C, Restaurant D, Restaurant E, Restaurant F, Restaurant G, Restaurant H, Restaurant I, Restaurant J, Restaurant K, Restaurant L, Restaurant M, Restaurant N, Restaurant O, Restaurant P, Restaurant Q, Restaurant R, Restaurant S, Restaurant T, Restaurant U, Restaurant V, Restaurant W, Restaurant X, Restaurant Y, Restaurant Z');
  assert.strictEqual(rows2[4], 'Уникальные названия ресторанов в Токио: Restaurant J, Restaurant K, Restaurant L, Restaurant M, Restaurant N, Restaurant O, Restaurant P, Restaurant Q, Restaurant R');
});
