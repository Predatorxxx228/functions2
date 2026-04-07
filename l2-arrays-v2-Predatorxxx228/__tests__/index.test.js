// @ts-check
/* eslint-disable */
import { test } from 'node:test';
import assert from 'assert/strict';
import * as funcs from '../index.js';

test('step1', () => {
  assert.strictEqual(funcs.findMin([2, 12, 7, 35, 9]), 2);
  assert.strictEqual(funcs.findMin([-3, -5, -1, -8]), -8);
  assert.deepStrictEqual(funcs.findMin([]), []);
});

test('step2', () => {
  assert.strictEqual(funcs.calculateSum([1, 2, 3, 4, 5]), 15);
  assert.strictEqual(funcs.calculateSum([10, 20, 30]), 60);
  assert.strictEqual(funcs.calculateSum([7, 8, 9, 10]), 34);
  assert.deepStrictEqual(funcs.calculateSum([]), 0);
});

test('step3', () => {
  assert.deepStrictEqual(funcs.getOddNumbers([1, 2, 3, 4, 5, 6]), [1, 3, 5]);
  assert.deepStrictEqual(funcs.getOddNumbers([7, 9, 11, 12, 14, 16]), [7, 9, 11]);
});

test('step4', () => {
  assert.deepStrictEqual(funcs.getUnion([1, 2, 3, 4], [5, 6]), [1, 2, 3, 4, 5, 6]);
  assert.deepStrictEqual(funcs.getUnion(['apple', 'banana', 'cherry'], ['date', 'elderberry']), ['apple', 'banana', 'cherry', 'date', 'elderberry']);
  assert.deepStrictEqual(funcs.getUnion([], [7, 8, 9]), [7, 8, 9]);
});

test('step5', () => {
  assert.strictEqual(funcs.findSmallestElement([[-1, -2, -3], [1, 2, 3], [4, 5, 6], [7, 8, 9]]), -3);
  assert.strictEqual(funcs.findSmallestElement([[10, 20, 30], [15, 25], [5, 50, 500]]), 5);
  assert.deepStrictEqual(funcs.findSmallestElement([]), []);
  assert.strictEqual(funcs.findSmallestElement([[[[-1, -2, -3], [-4, -5, -6]], [[-7, -8, -9]]]]), -9);
  assert.strictEqual(funcs.findSmallestElement([[[[0, 0, 0], [0, 0, 0]], [[0, 0, 0]]]]), 0);
});
