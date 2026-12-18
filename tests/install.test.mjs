import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

test('installation request survives login and is cleared on appinstalled', () => {
  const window = new EventTarget();
  runInNewContext(readFileSync('public/install.js', 'utf8'), { window, Event });
  const request = new Event('beforeinstallprompt', { cancelable: true });
  request.prompt = () => {};
  window.dispatchEvent(request);
  assert.equal(request.defaultPrevented, true);
  assert.equal(window.biaInstall.prompt, request);
  let changes = 0;
  window.addEventListener('bia-install-change', () => changes++);
  window.dispatchEvent(new Event('appinstalled'));
  assert.equal(changes, 1);
  assert.equal(window.biaInstall.installed, true);
  assert.equal(window.biaInstall.prompt, null);
  window.dispatchEvent(request);
  assert.equal(window.biaInstall.prompt, null);
});

test('installation icons match their declared dimensions', () => {
  for (const size of [192, 512]) {
    const png = readFileSync(`public/icon-${size}.png`);
    assert.equal(png.readUInt32BE(16), size);
    assert.equal(png.readUInt32BE(20), size);
  }
});
