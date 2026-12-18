// Capture the one-shot event before React loads or authentication finishes.
(() => {
  const state = { prompt: null, installed: false };
  window.biaInstall = state;
  window.addEventListener('beforeinstallprompt', event => {
    if (state.installed || typeof event.prompt !== 'function') return;
    event.preventDefault();
    state.prompt = event;
    window.dispatchEvent(new Event('bia-install-change'));
  });
  window.addEventListener('appinstalled', () => {
    state.installed = true;
    state.prompt = null;
    window.dispatchEvent(new Event('bia-install-change'));
  });
})();
