// Capture before an action closes its dialog or switches the current view.
export function installFeedback(root: HTMLElement) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const activate = (event: MouseEvent) => {
    if (!(event.target instanceof Element) || !event.isTrusted) return;
    const button = event.target.closest<HTMLElement>('button, [role="button"]');
    if (!button || button.matches(':disabled, [aria-disabled="true"]')) return;
    if (!reduced.matches && button.animate) {
      button.animate([
        { scale: '0.965', filter: 'brightness(1.22)' },
        { scale: '1.015', offset: .58 },
        { scale: '1', filter: 'brightness(1)' },
      ], { duration: 240, easing: 'ease-out' });
    }
    if (navigator.vibrate && localStorage.getItem('bn-haptics') !== 'off') {
      navigator.vibrate(12);
    }
  };
  root.addEventListener('click', activate, true);
  return () => root.removeEventListener('click', activate, true);
}
