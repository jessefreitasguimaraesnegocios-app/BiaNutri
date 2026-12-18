import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buttonStyles, readButtonStyle } from '../buttonStyles.ts';

test('all eight button styles have previews and can be restored', () => {
  const css = readFileSync('components/ButtonStyles.css', 'utf8');
  assert.equal(Object.keys(buttonStyles).length, 8);
  for (const id of Object.keys(buttonStyles)) {
    assert.equal(readButtonStyle(id), id);
    assert.ok(css.includes(`[data-buttons="${id}"] {`));
  }
});

test('missing or unknown preferences keep Liquid Glass', () => {
  for (const value of [null, '', 'unknown', 'constructor', '__proto__']) {
    assert.equal(readButtonStyle(value), 'glass');
  }
});
