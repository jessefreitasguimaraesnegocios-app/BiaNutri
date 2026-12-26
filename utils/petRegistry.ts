// Stable IDs preserve existing preferences. Image files are references, not runtime sprites.
const variants = {
  'panda eating bamboo.png': 'bamboo',
  'bia.png': 'sprout',
  'bia1.png': 'baby',
  '4.jpeg': 'wave',
  '5.jpeg': 'forest',
  '6.jpeg': 'paw',
  '7.jpeg': 'heart',
  '9.png': 'hug',
  '10.png': 'scarf',
  'detective panda with headphones.png': 'detective',
  '1.gif': 'fox',
  '2.gif': 'ranger',
  '8.png': 'hero',
  '12.png': 'raven',
  'ChatGPT Image Nov 24, 2025, 10_31_31 PM.png': 'glasses',
  'caveira.gif': 'skeleton',
  'fighting stance.gif': 'boxer',
  'girl making an iconic pose.gif': 'hood',
  'uma-cavera-com-peitos-segurando-um-pendriv__76cf55d0.png': 'cat',
  'uma-cavera-com-peitos-segurando-um-pendriv__bdbaa510.png': 'copper',
} as const;

export type Variant = typeof variants[keyof typeof variants];
export type PetDefinition = { id: string; name: string } & (
  { type: 'figure'; variant: Variant } | { type: 'glb'; src: string }
);
const pets: PetDefinition[] = Object.entries(variants).map(([id, variant]) => ({
  id, name: variant, type: 'figure', variant
}));
pets.push({ id: 'panda.glb', name: 'Panda', type: 'glb',
  src: new URL('../src/assets/avatars/panda.glb', import.meta.url).href });
export const getAvailablePets = () => pets;
