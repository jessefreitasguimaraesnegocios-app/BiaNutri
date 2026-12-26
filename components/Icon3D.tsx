import React from 'react';

type IconName = 'camera_with_flash' | 'framed_picture' | 'bar_chart' | 'shield' | 'spiral_calendar'
  | 'green_salad' | 'setting' | 'globe_showing_americas' | 'sun' | 'crescent_moon'
  | 'artist_palette' | 'control_knobs' | 'vibration_mode' | 'bullseye' | 'droplet'
  | 'alarm_clock' | 'calculator' | 'gear';

// Decorative only: the adjacent text or button label supplies the accessible name.
export default function Icon3D({ name, size = 26 }: { name: IconName; size?: number }) {
  const library = name === 'calculator' || name === 'setting' ? '3dicons' : 'fluent';
  return <img src={`/icons/${library}/${name}.png`} alt="" aria-hidden="true"
    draggable={false} width={size} height={size} className="bn-icon3d" />;
}
