import test from 'node:test';
import assert from 'node:assert/strict';
import { add, sub, mul, div } from '../src/calculator.js';

test('adds positive numbers', () => {
    assert.equal(add(2, 3), 5);
});

test('adds negative numbers', () => {
    assert.equal(add(-2, 1), -1);
});

test('subs positive numbers', () => {
    assert.equal(sub(2, 3), -1);
});

test('subs negative numbers', () => {
    assert.equal(sub(-2, 1), -3);
});

test('muls positive numbers', () => {
    assert.equal(mul(2, 3), 6);
});

test('muls negative numbers', () => {
    assert.equal(mul(-2, 1), -2);
});

test('divs positive numbers', () => {
    assert.equal(div(3, 3), 1);
});

test('divs negative numbers', () => {
    assert.equal(div(-2, 1), -2);
});
