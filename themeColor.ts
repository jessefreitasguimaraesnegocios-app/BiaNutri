import type { ColorPalette } from './types';

export const isHex = (value: string | null): value is string =>
  value !== null && /^#[0-9a-f]{6}$/i.test(value);

export function customPalette(hex: string): ColorPalette {
  const mix = (percent: number) =>
    `color-mix(in srgb, ${hex}, ${percent > 0 ? 'white' : 'black'} ${Math.abs(percent)}%)`;
  return {
    50: mix(95), 100: mix(88), 200: mix(74), 300: mix(58), 400: mix(26),
    500: hex, 600: mix(-16), 700: mix(-60), 800: mix(-74), 900: mix(-85),
  };
}

export function contrastText(hex: string) {
  const [r, g, b] = [1, 3, 5].map(index => {
    const c = parseInt(hex.slice(index, index + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? '#000' : '#fff';
}
