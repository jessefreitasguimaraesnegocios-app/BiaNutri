
import React, { useState, useRef, useEffect } from 'react';
import ThemePicker from './ThemePicker';
import BrandMark from './BrandMark';
import { Moon, Sun, Languages, LogOut } from 'lucide-react';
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
  currentColor: string;
  lastCustomColor: string | null;
  onTitleClick?: () => void;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, lang, toggleLang, texts, onColorChange, currentColor, lastCustomColor, onTitleClick, onLogout }) => {
  const [haptics, setHaptics] = useState(() => localStorage.getItem('bn-haptics') !== 'off');
  const [editing, setEditing] = useState(false);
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
              onClick={() => { setEditing(false); setShowColors(!showColors); }}
              aria-expanded={showColors} className="bn-emblem"
              aria-label={texts.chooseColor}
            >
              <BrandMark />
            </button>

            {/* Color Palette Popover */}
            {showColors && (
              <div className="absolute top-full left-0 mt-3 p-3 bg-white dark:bg-slate-800 shadow-xl rounded-xl border border-slate-100 dark:border-slate-700 w-72 max-w-[calc(100vw-2rem)] max-h-[75dvh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200 z-50">
                {editing ? (
                  <ThemePicker pt={lang === 'pt'}
                    initial={lastCustomColor ?? COLOR_PALETTES[currentColor]?.[500] ?? currentColor}
                    onCancel={() => setEditing(false)}
                    onApply={hex => { onColorChange(hex); setShowColors(false); }} />
                ) : <>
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
                <button type="button" className="bn-setting items-center rounded-xl" onClick={() => setEditing(true)}>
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
              Bia<i>Nutri</i>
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