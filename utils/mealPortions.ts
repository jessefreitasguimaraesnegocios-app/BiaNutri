import type { NutritionalInfo } from '../types';

const fields = ['calories', 'protein', 'carbs', 'fat', 'fiber', 'sugar'] as const;
type Values = Pick<NutritionalInfo, typeof fields[number]>;
export type Correction = { id: number; grams: number };

// USDA FoodData Central, SR Legacy 04/2018. Edible portion, per 100 g.
// Columns: FDC ID, labels, kcal, protein, carbohydrate, fat, fiber and total sugars (g).
function reference(id: number, pt: string, en: string, calories: number, protein: number,
  carbs: number, fat: number, fiber: number, sugar: number) {
  return { id, pt, en, calories, protein, carbs, fat, fiber, sugar };
}

export const references = [
  reference(171705, 'Abacate cru', 'Raw avocado', 160, 2, 8.53, 14.66, 6.7, 0.66),
  reference(168878, 'Arroz branco cozido, grão longo', 'Cooked long-grain white rice', 130, 2.69, 28.17, 0.28, 0.4, 0.05),
  reference(173944, 'Banana crua', 'Raw banana', 89, 1.09, 22.84, 0.33, 2.6, 12.23),
  reference(173735, 'Feijão preto cozido sem sal', 'Black beans boiled without salt', 132, 8.86, 23.71, 0.54, 8.7, 0.32),
  reference(173424, 'Ovo cozido', 'Hard-boiled egg', 155, 12.58, 1.12, 10.61, 0, 1.12),
  reference(171477, 'Peito de frango assado sem pele', 'Roasted skinless chicken breast', 165, 31.02, 0, 3.57, 0, 0),
  reference(168917, 'Quinoa cozida', 'Cooked quinoa', 120, 4.4, 21.3, 1.92, 2.8, 0.87),
  reference(169977, 'Repolho roxo cru', 'Raw red cabbage', 31, 1.43, 7.37, 0.16, 2.1, 3.83),
  reference(175168, 'Salmão do Atlântico de criação, grelhado', 'Farmed Atlantic salmon, dry heat', 206, 22.1, 0, 12.35, 0, 0),
  reference(170457, 'Tomate vermelho cru', 'Raw red tomato', 18, 0.88, 3.89, 0.2, 1.2, 2.63),
];

export function portion(food: NutritionalInfo, percent = 100, correction?: Correction): NutritionalInfo {
  const ref = correction && references.find(r => r.id === correction.id);
  const result = { ...food };
  const fraction = percent / 100;
  if (correction && (!ref || !Number.isFinite(correction.grams) || correction.grams <= 0)) {
    throw new RangeError('Invalid reference or weight');
  }
  const factor = fraction * (correction ? correction.grams / 100 : 1);
  for (const field of fields) result[field] = (ref ?? food)[field] * factor;
  if (ref && correction) {
    result.foodNamePt = result.foodName = ref.pt;
    result.foodNameEn = ref.en;
    const source = referenceDescription(ref.id, correction.grams * fraction);
    result.description = result.descriptionPt = result.descriptionEn = source;
  }
  return result;
}

function referenceDescription(id: number, grams: number) {
  return `${Number(grams.toFixed(2))} g · USDA FoodData Central #${id}`;
}

export function totalNutrients(items: Values[]) {
  const total = { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0 };
  for (const food of items) for (const field of fields) total[field] += food[field];
  return total;
}
