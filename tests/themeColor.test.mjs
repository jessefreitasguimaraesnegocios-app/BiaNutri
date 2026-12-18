import test from 'node:test';
import assert from 'node:assert/strict';
import { hexToHsv, hsvToHex } from '../themeColor.ts';

test('HSV hue, saturation and value cover primary colors and grayscale', () => {
  assert.equal(hsvToHex(0, 100, 100), '#ff0000');
  assert.equal(hsvToHex(120, 100, 100), '#00ff00');
  assert.equal(hsvToHex(240, 100, 100), '#0000ff');
  assert.equal(hsvToHex(360, 100, 100), '#ff0000');
  assert.equal(hsvToHex(170, 0, 100), '#ffffff');
  assert.equal(hsvToHex(300, 80, 0), '#000000');
});

test('opening and applying a saved color preserves the exact hex', () => {
  for (const hex of ['#000000', '#ffffff', '#555555', '#c69249', '#35bf87', '#1249ad', '#ff009f']) {
    const { h, s, v } = hexToHsv(hex);
    assert.equal(hsvToHex(h, s, v), hex);
  }
});
