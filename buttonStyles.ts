export const buttonStyles = {
  original: 'Original',
  glass: 'Liquid Glass',
  flat: 'Flat + Outline',
  holo: 'Holographic',
  metal: 'Metallic + Glass',
  soft: 'Neumorphism',
  brutal: 'Neubrutalism',
  anime: 'Anime + 3D Tactile',
  clay: 'Claymorphism',
} as const;

export type ButtonStyle = keyof typeof buttonStyles;

export function readButtonStyle(value: string | null): ButtonStyle {
  return value && Object.hasOwn(buttonStyles, value) ? value as ButtonStyle : 'glass';
}
