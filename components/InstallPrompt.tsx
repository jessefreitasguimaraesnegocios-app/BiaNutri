import React, { useState, useEffect } from 'react';
import { X, Download } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

declare global {
  interface Window {
    biaInstall?: { prompt: BeforeInstallPromptEvent | null; installed: boolean };
  }
}

interface InstallPromptProps {
  theme: 'light' | 'dark';
  lang: 'pt' | 'en';
}

const InstallPrompt: React.FC<InstallPromptProps> = ({ theme, lang }) => {
  const [showPrompt, setShowPrompt] = useState(false);
  const [manual, setManual] = useState(false);
  const [busy, setBusy] = useState(false);
  const [available, setAvailable] = useState(!!window.biaInstall?.prompt);
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(navigator.userAgent);

  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)');
    const installed = () => standalone.matches || window.biaInstall?.installed ||
      (navigator as Navigator & { standalone?: boolean }).standalone;
    if (installed()) return;
    const timer = window.setTimeout(() => {
      if (!installed()) setShowPrompt(true);
    }, 2000);
    function sync() {
      setAvailable(!!window.biaInstall?.prompt);
      if (installed()) {
        window.clearTimeout(timer);
        setShowPrompt(false);
      }
    }
    sync();
    window.addEventListener('bia-install-change', sync);
    standalone.addEventListener?.('change', sync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('bia-install-change', sync);
      standalone.removeEventListener?.('change', sync);
    };
  }, []);

  const handleDismiss = () => setShowPrompt(false);
  const handleInstall = async () => {
    const state = window.biaInstall;
    const request = state?.prompt;
    if (!request || !state) {
      setManual(true);
      return;
    }
    state.prompt = null;
    setAvailable(false);
    setBusy(true);
    try {
      // Keep the native prompt in the original click gesture.
      await request.prompt();
      await request.userChoice;
      handleDismiss();
    } catch {
      setManual(true);
    } finally {
      setBusy(false);
    }
  };

  if (!showPrompt) return null;

  const texts = {
    pt: {
      title: 'Instalar BiaNutri',
      description: 'Instale o app para acesso rápido e experiência melhor!',
      install: 'Instalar',
      help: 'Como instalar',
      close: 'Fechar',
      steps: ios
        ? 'Abra o BiaNutri no Safari. Toque em Compartilhar, escolha “Adicionar à Tela de Início” e confirme em “Adicionar”.'
        : android
          ? 'Abra o BiaNutri no Chrome. Toque em ⋮ e procure “Adicionar à tela inicial” ou “Instalar aplicativo”. Confirme a instalação.'
          : 'Abra o site no Chrome ou Edge e procure o ícone de instalação na barra de endereço. No Safari do Mac, use Arquivo → Adicionar ao Dock.',
      dismiss: 'Agora não'
    },
    en: {
      title: 'Install BiaNutri',
      description: 'Install the app for quick access and better experience!',
      install: 'Install',
      help: 'How to install',
      close: 'Close',
      steps: ios
        ? 'Open BiaNutri in Safari. Tap Share, choose “Add to Home Screen” and tap “Add”.'
        : android
          ? 'Open BiaNutri in Chrome. Tap ⋮ and look for “Add to Home screen” or “Install app”. Confirm installation.'
          : 'Open the site in Chrome or Edge and look for the install icon in the address bar. In Safari on Mac, use File → Add to Dock.',
      dismiss: 'Not now'
    }
  };

  const t = texts[lang];

  return (
    <div role="dialog" aria-modal="true" aria-label={t.title} className="fixed inset-0 z-[110] overflow-y-auto flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className={`relative w-full max-w-sm rounded-2xl shadow-2xl ${
        theme === 'dark' 
          ? 'bg-slate-800 border border-slate-700' 
          : 'bg-white border border-slate-200'
      }`}>
        <button
          onClick={handleDismiss}
          aria-label={t.close}
          className={`absolute top-4 right-4 p-1 rounded-full transition-colors ${
            theme === 'dark' 
              ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-700' 
              : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
          }`}
        >
          <X size={20} />
        </button>

        <div className="p-6 pt-8">
          <div className="flex items-center justify-center mb-4">
            <div className="p-2 rounded-2xl bg-transparent">
              <img 
                src="/icon-192.png" 
                alt="BiaNutri" 
                className="w-16 h-16 rounded-2xl shadow-lg"
              />
            </div>
          </div>

          <h3 className={`text-xl font-bold text-center mb-2 ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}>
            {t.title}
          </h3>

          <p className={`text-sm text-center mb-6 ${
            theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
          }`}>
            {manual ? t.steps : t.description}
          </p>

          <div className="flex gap-3">
            <button
              onClick={handleDismiss}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-colors ${
                theme === 'dark'
                  ? 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {manual ? t.close : t.dismiss}
            </button>
            {(!manual || available) && <button
              disabled={busy}
              onClick={handleInstall}
              className="flex-1 py-3 px-4 rounded-xl font-semibold bg-brand-500 hover:bg-brand-600 text-white transition-colors flex items-center justify-center gap-2"
            >
              <Download size={18} />
              {busy ? '…' : available ? t.install : t.help}
            </button>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstallPrompt;
