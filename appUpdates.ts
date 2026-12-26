// VitePWA registers the worker on load and activates new versions automatically.
export function watchAppUpdates() {
  const workers = navigator.serviceWorker;
  if (!workers) return;

  let controller = workers.controller;
  let pending = false;
  let busy = false;
  let lastInteraction = Date.now();

  function applyUpdate() {
    if (!pending || document.hidden || !navigator.onLine || Date.now() - lastInteraction < 5000) return;
    if (!document.querySelector('[data-update-safe="true"]') ||
        document.querySelector('input:focus, textarea:focus, select:focus, dialog[open], [role="dialog"], [aria-expanded="true"], .fixed.inset-0')) return;
    pending = false;
    window.location.reload();
  }

  function activated() {
    // The first claim on a fresh installation isn't a version change.
    if (controller && workers.controller && controller !== workers.controller) pending = true;
    controller = workers.controller;
    applyUpdate();
  }

  async function check() {
    if (document.hidden || !navigator.onLine || busy) return;
    busy = true;
    try {
      const registration = await workers.getRegistration();
      if (registration && !registration.installing) await registration.update();
    } catch {
      // Connectivity can disappear during a check. Retry on resume or next interval.
    } finally {
      busy = false;
    }
  }

  function interacted() { lastInteraction = Date.now(); }
  const interactions = ['pointerdown', 'keydown', 'input', 'scroll'];
  interactions.forEach(event => document.addEventListener(event, interacted, true));
  workers.addEventListener('controllerchange', activated);
  document.addEventListener('visibilitychange', check);
  window.addEventListener('online', check);
  window.addEventListener('pageshow', check);
  const checks = window.setInterval(check, 15 * 60_000);
  const retries = window.setInterval(applyUpdate, 2500);

  return () => {
    interactions.forEach(event => document.removeEventListener(event, interacted, true));
    workers.removeEventListener('controllerchange', activated);
    document.removeEventListener('visibilitychange', check);
    window.removeEventListener('online', check);
    window.removeEventListener('pageshow', check);
    window.clearInterval(checks);
    window.clearInterval(retries);
  };
}
