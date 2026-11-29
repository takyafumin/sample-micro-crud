import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planPaste } from '../../resources/js/grid-paste.js';

const range = (rowStart, colStart, rowEnd = rowStart, colEnd = colStart) => ({ rowStart, colStart, rowEnd, colEnd });
const grid = (plan) => Array.from({ length: plan.height }, (_, r) => Array.from({ length: plan.width }, (_, c) => plan.valueAt(r, c)));

test('pastes a block once from a single selected cell', () => {
    assert.deepEqual(grid(planPaste([['a', 'b'], ['c', 'd']], range(0, 0), 10, 5)), [['a', 'b'], ['c', 'd']]);
});

test('fills a range with a single value', () => {
    assert.deepEqual(grid(planPaste([['x']], range(1, 1, 3, 2), 10, 5)), [['x', 'x'], ['x', 'x'], ['x', 'x']]);
});

test('tiles a block when the selection is an exact multiple', () => {
    assert.deepEqual(grid(planPaste([['a', 'b']], range(0, 0, 1, 3), 10, 5)), [['a', 'b', 'a', 'b'], ['a', 'b', 'a', 'b']]);
});

test('pastes once when the selection is not a multiple', () => {
    assert.deepEqual(grid(planPaste([['a', 'b'], ['c', 'd']], range(0, 0, 2, 2), 10, 5)), [['a', 'b'], ['c', 'd']]);
});

test('cuts off at the table edge and pads ragged rows', () => {
    assert.deepEqual(grid(planPaste([['a', 'b', 'c'], ['d']], range(4, 3), 5, 5)), [['a', 'b']]);
    assert.deepEqual(grid(planPaste([['a', 'b'], ['c']], range(0, 0), 5, 5)), [['a', 'b'], ['c', '']]);
});
