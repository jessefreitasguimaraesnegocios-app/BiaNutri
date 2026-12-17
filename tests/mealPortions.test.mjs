import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const source = readFileSync(new URL('../utils/mealPortions.ts', import.meta.url), 'utf8');
const { portion, totalNutrients, references } = await import('data:text/javascript;base64,' +
  Buffer.from(ts.transpile(source, { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext })).toString('base64'));
const food = { foodName:'Teste', description:'Foto', calories:201, protein:12, carbs:16, fat:10, fiber:1, sugar:2 };
const fields = ['calories','protein','carbs','fat','fiber','sugar'];
const ids = [175168,171705,168917,170457,169977];
// Expected totals calculated independently from the USDA SR Legacy CSV.
const samples = [
  [[150,60,100,50,40], [546.4,39.762,31.311,29.405,8.26,4.113]],
  [[90,35,150,80,60], [454.4,28.752,42.4695,19.382,8.765,5.938]],
  [[125,90,75,65,35], [514.05,33.7975,28.76,30.2575,9.645,4.2965]],
];
for (const [grams, expected] of samples) {
  test('USDA plate ' + grams.join('/'), () => {
    const totals = totalNutrients(ids.map((id,i) => portion(food,100,{id,grams:grams[i]})));
    fields.forEach((key,i) => assert.ok(Math.abs(totals[key]-expected[i]) < 1e-8,key));
  });
}
test('percentage scales the corrected weight once, without modifying the original', () => {
  const result = portion(food,50,{id:168878,grams:150});
  assert.equal(result.calories,97.5);
  assert.match(result.description,/75 g/);
  assert.equal(food.calories,201);
  assert.deepEqual(portion(food),food);
  assert.equal(portion(food,25).calories,50.25);
  assert.equal(portion(food,0).protein,0);
});
test('reject invalid weights and unknown references', () => {
  for(const grams of [0,-10,NaN,Infinity]) assert.throws(()=>portion(food,100,{id:168878,grams}));
  assert.throws(()=>portion(food,100,{id:0,grams:50}));
});
test('mixed estimates and references retain fractional values until display', () => {
  const totals = totalNutrients([portion(food,25),portion(food,50,{id:173944,grams:75})]);
  assert.equal(totals.calories,83.625);
  assert.equal(new Set(references.map(r=>r.id)).size,10);
});
