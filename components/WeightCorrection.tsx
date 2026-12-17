import React from 'react';
import { references, type Correction } from '../utils/mealPortions';
import type { Language } from '../types';

export default function WeightCorrection({ lang, value, onChange }: {
  lang: Language;
  value?: Correction;
  onChange: (next: Correction) => void;
}) {
  const pt = lang === 'pt';
  return (
    <details className="mt-3 text-sm">
      <summary className="cursor-pointer py-2 font-semibold text-brand-700 dark:text-brand-300">
        {pt ? 'Ajustar pelo peso (USDA)' : 'Adjust by weight (USDA)'}
      </summary>
      <form className="space-y-3" onSubmit={event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        onChange({ id: Number(data.get('reference')), grams: Number(data.get('grams')) });
        event.currentTarget.closest('details')?.removeAttribute('open');
      }}>
        <p>{pt ? 'Escolha o alimento e o preparo. Informe o peso comestível antes de aplicar a porcentagem consumida. Registre o óleo e os molhos à parte.' : 'Choose the food and preparation. Enter edible weight before applying the consumed percentage. Count oils and sauces separately.'}</p>
        <select className="w-full p-2" required name="reference" aria-label={pt ? 'Alimento e preparo' : 'Food and preparation'} defaultValue={value?.id ?? ''}>
          <option value="" disabled>{pt ? 'Selecione o alimento' : 'Choose food'}</option>
          {references.map(ref => <option key={ref.id} value={ref.id}>{ref[lang]}</option>)}
        </select>
        <label className="block">{pt ? 'Peso da porção inteira (g)' : 'Full portion weight (g)'}
          <input name="grams" className="w-full p-2" type="number" inputMode="decimal" min="0.1" max="10000" step="0.1" required defaultValue={value?.grams} />
        </label>
        <button className="bg-brand-500 rounded-xl w-full py-3 font-semibold" type="submit">{pt ? 'Aplicar peso' : 'Apply weight'}</button>
      </form>
    </details>
  );
}
