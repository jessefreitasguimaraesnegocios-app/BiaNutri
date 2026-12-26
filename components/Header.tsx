import Icon3D from './Icon3D';

import React, { useState, useRef, useEffect } from 'react';
import { buttonStyles, type ButtonStyle } from '../buttonStyles';
import './ButtonStyles.css';
import ThemePicker from './ThemePicker';
import { LogOut, X, ArrowLeft, Check, ChevronRight } from 'lucide-react';
import { Theme, Language, Translation } from '../types';
import { COLOR_PALETTES } from '../constants';
import './Preferences.css';

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
  lang: Language;
  toggleLang: () => void;
  texts: Translation;
  onColorChange: (colorKey: string) => void;
  buttonStyle: ButtonStyle;
  onButtonStyleChange: (style: ButtonStyle) => void;
  currentColor: string;
  lastCustomColor: string | null;
  onTitleClick?: () => void;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, lang, toggleLang, texts, onColorChange, buttonStyle, onButtonStyleChange, currentColor, lastCustomColor, onTitleClick, onLogout }) => {
  const [haptics, setHaptics] = useState(() => localStorage.getItem('bn-haptics') !== 'off');
  const [page, setPage] = useState<'menu' | 'color' | 'buttons'>('menu');
  const styleTitle = lang === 'pt' ? 'Estilo dos botões' : 'Button style';
  const pt = lang === 'pt';
  const title = pt ? 'Preferências' : 'Preferences';
  const dialog = useRef<HTMLDialogElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const previous = useRef<HTMLButtonElement | null>(null);
  const open = () => {
    setPage('menu');
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const enter = (next: 'buttons' | 'color', button: HTMLButtonElement) => {
    previous.current = button;
    setPage(next);
  };
  useEffect(() => {
    if (!dialog.current?.open) return;
    if (page === 'menu') previous.current?.focus();
    else if (page === 'buttons') back.current?.focus();
    dialog.current.scrollTop = 0;
  }, [page]);

  return (
    <header className="bn-header sticky top-0 z-50">
      <div className="max-w-md mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          {buttonStyle === 'original' && (
            <button onClick={open} className="bn-classic-logo" aria-label={title} aria-haspopup="dialog">B</button>
          )}
          <h1 className="text-lg font-bold cursor-pointer" onClick={onTitleClick}>
            {buttonStyle === 'original' ? 'BiaNutri' : <>Bia<i>Nutri</i></>}
          </h1>
        </div>
        <button className="bn-preferences-trigger btn-vivo" aria-haspopup="dialog" onClick={open}>
          <Icon3D name="setting" />{title}
        </button>
      </div>
      <dialog className="bn-prefs" ref={dialog} onClose={() => setPage('menu')} aria-labelledby="bn-pref-title"
        onCancel={e => { if (page !== 'menu') { e.preventDefault(); setPage('menu'); } }}
        onClick={e => { if (e.target === e.currentTarget) close(); }}>
        <section key={page}>
          <div className="pref-heading">
            {page !== 'menu' && <button ref={back} aria-label={pt ? 'Voltar' : 'Back'} onClick={() => setPage('menu')}><ArrowLeft size={19}/></button>}
             {page === 'menu' && <Icon3D name="gear" size={28}/>}
            <h2 id="bn-pref-title">{page === 'buttons' ? styleTitle : page === 'color' ? (pt ? 'Personalizar' : 'Customize') : title}</h2>
            <button aria-label={pt ? 'Fechar' : 'Close'} onClick={close}><X size={18}/></button>
          </div>
          {page === 'buttons' ? (
            <div role="group" aria-label={styleTitle} className="grid gap-3 px-2 pb-3">
              {(Object.keys(buttonStyles) as ButtonStyle[]).map(style => (
                <button type="button" key={style} data-buttons={style}
                  className="bn-style-choice relative" aria-pressed={buttonStyle === style}
                  onClick={() => { onButtonStyleChange(style); setPage('menu'); }}>
                  {buttonStyles[style]}
                  {buttonStyle === style && <Check size={17} className="absolute right-3 top-1/2 -translate-y-1/2" />}
                </button>
              ))}
            </div>
          ) : page === 'color' ? (
            <ThemePicker pt={pt} initial={lastCustomColor ?? COLOR_PALETTES[currentColor]?.[500] ?? currentColor}
              onCancel={() => setPage('menu')} onApply={hex => { onColorChange(hex); setPage('menu'); }} />
          ) : <>
            <div className="pref-line">
              <Icon3D name="globe_showing_americas"/>{pt ? 'Idioma' : 'Language'}
              <div className="pref-segment">
                <button aria-pressed={pt} onClick={() => !pt && toggleLang()}>PT</button>
                <button aria-pressed={!pt} onClick={() => pt && toggleLang()}>EN</button>
              </div>
            </div>
            <div className="pref-line">
              <Icon3D name={theme === 'light' ? 'sun' : 'crescent_moon'}/>{pt ? 'Tema' : 'Theme'}
              <div className="pref-segment">
                <button aria-pressed={theme === 'light'} onClick={() => theme !== 'light' && toggleTheme()}>{pt ? 'Claro' : 'Light'}</button>
                <button aria-pressed={theme === 'dark'} onClick={() => theme !== 'dark' && toggleTheme()}>{pt ? 'Escuro' : 'Dark'}</button>
              </div>
            </div>
            <button className="pref-line pref-link" onClick={e => enter('buttons', e.currentTarget)}>
              <Icon3D name="control_knobs"/><span>{styleTitle}<small>{buttonStyles[buttonStyle]}</small></span><ChevronRight size={18}/>
            </button>
            <div className="pref-palette" role="group" aria-label={texts.chooseColor}>
              <div className="pref-line"><Icon3D name="artist_palette"/>{pt ? 'Cor do tema' : 'Theme color'}</div>
              <div className="pref-swatches">
                {Object.entries(COLOR_PALETTES).map(([key, palette]) => (
                  <button key={key} aria-label={pt ? colorNames[key] : key} aria-pressed={currentColor === key}
                    onClick={() => onColorChange(key)}>
                    <span style={{backgroundColor:palette[500]}}>{currentColor === key && <Check size={16}/>}</span>
                  </button>
                ))}
                <button aria-label={pt ? 'Personalizar' : 'Customize'} onClick={e => enter('color',e.currentTarget)}>
                  <span className="pref-spectrum" />
                </button>
              </div>
              <div className="pref-colors">
                <button onClick={e => enter('color',e.currentTarget)}>{pt ? 'Personalizar' : 'Customize'} <ChevronRight size={15}/></button>
                {lastCustomColor && <button onClick={() => onColorChange(lastCustomColor)}>
                  <span style={{backgroundColor:lastCustomColor}}/>{pt ? 'Última cor' : 'Last color'}
                </button>}
              </div>
            </div>
            {'vibrate' in navigator && <button className="pref-line pref-link" role="switch" aria-checked={haptics}
              onClick={() => { localStorage.setItem('bn-haptics', haptics ? 'off' : 'on'); setHaptics(!haptics); }}>
              <Icon3D name="vibration_mode"/>{pt ? 'Vibração' : 'Haptics'}<span className="pref-switch"/>
            </button>}
            {onLogout && <button className="pref-line pref-exit" onClick={() => { close(); onLogout(); }}>
              <LogOut size={17}/>{pt ? 'Sair da conta' : 'Sign out'}
            </button>}
          </>}
        </section>
      </dialog>
    </header>
  );
};

const colorNames: Record<string,string> = {
  raspberry:'Framboesa', sage:'Sálvia', gold:'Dourado', green:'Verde', blue:'Azul', purple:'Roxo',
  orange:'Laranja', pink:'Rosa', red:'Vermelho', yellow:'Amarelo', brown:'Marrom',
};

export default Header;
