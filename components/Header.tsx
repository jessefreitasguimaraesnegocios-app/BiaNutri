
import React, { useState, useRef, useEffect } from 'react';
import { buttonStyles, type ButtonStyle } from '../buttonStyles';
import './ButtonStyles.css';
import ThemePicker from './ThemePicker';
import BrandMark from './BrandMark';
import { Moon, Sun, Languages, LogOut, Layers, ArrowLeft, Check, ChevronRight } from 'lucide-react';
import { Theme, Language, Translation } from '../types';
import { COLOR_PALETTES } from '../constants';
import { signOut } from '../services/authService';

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
  const [showColors, setShowColors] = useState(false);
  const colorMenuRef = useRef<HTMLDivElement>(null);

  // Close color menu on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (colorMenuRef.current && !colorMenuRef.current.contains(event.target as Node)) {
        setShowColors(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bn-header sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 py-3">
      <div className="max-w-md mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Color Picker Trigger */}
          <div className="relative" ref={colorMenuRef}>
            <button
              onClick={() => { setPage('menu'); setShowColors(!showColors); }}
              aria-expanded={showColors} className="bn-emblem"
              aria-label={lang === 'pt' ? 'Aparência e estilo dos botões' : 'Appearance and button style'}
            >
              {buttonStyle === 'original' ? <span className="bn-classic-logo">B</span> : <BrandMark />}
            </button>

            {/* Color Palette Popover */}
            {showColors && (
              <div className="absolute top-full left-0 mt-3 p-3 bg-white dark:bg-slate-800 shadow-xl rounded-xl border border-slate-100 dark:border-slate-700 w-72 max-w-[calc(100vw-2rem)] max-h-[75dvh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200 z-50">
                {page === 'buttons' ? (
                  <div onKeyDown={e => { if (e.key === 'Escape') setPage('menu'); }}>
                    <button type="button" autoFocus className="flex items-center gap-2 text-sm font-semibold pb-3"
                      onClick={() => setPage('menu')}>
                      <ArrowLeft size={18} /> {styleTitle}
                    </button>
                    <div role="group" aria-label={styleTitle} className="grid gap-3 px-2 pb-3">
                      {(Object.keys(buttonStyles) as ButtonStyle[]).map(style => (
                        <button type="button" key={style} data-buttons={style}
                          className="bn-style-choice relative" aria-pressed={buttonStyle === style}
                          onClick={() => { onButtonStyleChange(style); setShowColors(false); }}>
                          {buttonStyles[style]}
                          {buttonStyle === style && <Check size={17} className="absolute right-3 top-1/2 -translate-y-1/2" />}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : page === 'color' ? (
                  <ThemePicker pt={lang === 'pt'}
                    initial={lastCustomColor ?? COLOR_PALETTES[currentColor]?.[500] ?? currentColor}
                    onCancel={() => setPage('menu')}
                    onApply={hex => { onColorChange(hex); setShowColors(false); }} />
                ) : <>
                <button type="button" className="flex items-center gap-3 w-full p-2 mb-3 text-left rounded-xl"
                  style={{ background: 'var(--tint)' }} onClick={() => setPage('buttons')}>
                  <Layers size={19} />
                  <span className="flex-1 text-sm font-semibold">{styleTitle}
                    <span className="block text-xs font-normal">{buttonStyles[buttonStyle]}</span>
                  </span>
                  <ChevronRight size={17} />
                </button>
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2 px-1">
                  {texts.chooseColor}
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {Object.entries(COLOR_PALETTES).map(([key, palette]) => (
                    <button
                      key={key}
                      onClick={() => {
                        onColorChange(key);
                        setShowColors(false);
                      }}
                      className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${currentColor === key ? 'border-slate-900 dark:border-white scale-110' : 'border-transparent'}`}
                      style={{ backgroundColor: palette[500] }}
                      aria-label={`Select ${key} theme`}
                    />
                  ))}
                </div>
                <button type="button" className="bn-setting items-center rounded-xl" onClick={() => setPage('color')}>
                  <span className="w-6 h-6 rounded-full" style={{ background: 'conic-gradient(red,yellow,lime,cyan,blue,magenta,red)' }} />
                  {lang === 'pt' ? 'Personalizar' : 'Custom color'}
                </button>
                {lastCustomColor && (
                  <button type="button" className="bn-setting items-center rounded-xl text-sm"
                    aria-pressed={currentColor === lastCustomColor}
                    onClick={() => { onColorChange(lastCustomColor); setShowColors(false); }}>
                    <span className="w-6 h-6 rounded-full border" style={{ backgroundColor: lastCustomColor }} />
                    {lang === 'pt' ? 'Última cor' : 'Last color'}
                    <code className="text-xs">{lastCustomColor.toUpperCase()}</code>
                  </button>
                )}
                {'vibrate' in navigator && (
                  <button className="bn-setting" aria-pressed={haptics} onClick={() => {
                    localStorage.setItem('bn-haptics', haptics ? 'off' : 'on');
                    setHaptics(!haptics);
                  }}>
                    {lang === 'pt' ? 'Vibração' : 'Haptics'}
                    <span>{haptics ? '✓' : '—'}</span>
                  </button>
                )}
                </>}
              </div>
            )}
          </div>

          <div>
            <h1
              onClick={onTitleClick}
              className="text-lg font-bold text-slate-900 dark:text-white leading-tight cursor-pointer hover:text-brand-500 transition-colors select-none"
            >
              {buttonStyle === 'original' ? 'BiaNutri' : <>Bia<i>Nutri</i></>}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="btn-vivo p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 flex items-center gap-1 text-xs font-bold uppercase"
          >
            <Languages size={18} />
            {lang}
          </button>
          <button
            aria-label={lang === 'pt' ? 'Alternar tema' : 'Switch theme'} onClick={toggleTheme}
            className="btn-vivo p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            {theme === 'light' ? <Moon size={20} className="icone-vivo" /> : <Sun size={20} className="icone-vivo" />}
          </button>
          {onLogout && (
            <button
              onClick={onLogout}
              className="btn-vivo p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              title={lang === 'pt' ? 'Sair' : 'Logout'}
            >
              <LogOut size={20} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;