import React, { useState } from 'react';
import { hexToHsv, hsvToHex } from '../themeColor';

interface Props {
  initial: string;
  pt: boolean;
  onApply: (hex: string) => void;
  onCancel: () => void;
}

export default function ThemePicker({ initial, pt, onApply, onCancel }: Props) {
  const [color, setColor] = useState(() => hexToHsv(initial));
  const { h, s, v } = color;
  const hex = hsvToHex(h, s, v);
  const hue = hsvToHex(h, 100, 100);

  function pick(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const percent = (n: number) => Math.min(100, Math.max(0, n * 100));
    setColor({ h, s: percent((event.clientX - rect.left) / rect.width),
      v: percent((rect.bottom - event.clientY) / rect.height) });
  }

  const tracks = [
    ['h', pt ? 'Matiz' : 'Hue', 360, 'red,yellow,lime,cyan,blue,magenta,red'],
    ['s', pt ? 'Saturação' : 'Saturation', 100, 'white,' + hue],
    ['v', pt ? 'Valor' : 'Value', 100, 'black,' + hsvToHex(h, s, 100)],
  ] as const;

  return (
    <div className="text-sm" onKeyDown={event => { if (event.key === 'Escape') onCancel(); }}>
      <div className="flex items-center justify-between mb-3 font-semibold">
        {pt ? 'Cor personalizada' : 'Custom color'}
        <span className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full border" style={{ background: hex }} />
          <code>{hex.toUpperCase()}</code>
        </span>
      </div>
      <div aria-hidden="true" className="relative rounded-xl touch-none cursor-crosshair mb-3"
        style={{ height: 'clamp(80px, 20dvh, 150px)', background:
          'linear-gradient(transparent,black),linear-gradient(to right,white,transparent),' + hue }}
        onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); pick(event); }}
        onPointerMove={event => { if (event.currentTarget.hasPointerCapture(event.pointerId)) pick(event); }}>
        <span className="absolute rounded-full border-2 border-white w-4 h-4 pointer-events-none"
          style={{ left: s + '%', top: (100 - v) + '%', transform: 'translate(-50%,-50%)', boxShadow: '0 0 0 1px #0008' }} />
      </div>
      {tracks.map(([key, name, max, gradient]) => (
        <label key={key} className="block">
          <span className="flex justify-between">{name}<span>{Math.round(color[key])}{key === 'h' ? '°' : '%'}</span></span>
          <input className="bn-hsv" type="range" max={max} step="0.1" autoFocus={key === 'h'}
            style={{ background: 'linear-gradient(to right,' + gradient + ') center / 100% 10px no-repeat' }}
            value={color[key]} onChange={e => setColor({ ...color, [key]: e.target.valueAsNumber })} />
        </label>
      ))}
      <div className="flex gap-2 mt-2">
        <button type="button" className="flex-1 py-3 rounded-xl border" onClick={onCancel}>{pt ? 'Cancelar' : 'Cancel'}</button>
        <button type="button" className="flex-1 py-3 rounded-xl bg-brand-500 text-white font-semibold"
          onClick={() => onApply(hex)}>{pt ? 'Aplicar' : 'Apply'}</button>
      </div>
    </div>
  );
}
