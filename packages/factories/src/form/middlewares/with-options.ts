import { MiddlewareFn } from './types';

// Cliente deve implementar as opções específicas do seu projeto
// Exemplo: states, cities, countries, banks
const optionsMap: Record<string, any[] | (() => any[])> = {
  // Placeholder - cliente deve injetar suas próprias opções
  // states: getStateIds,
  // cities: getUniqueSortedCities,
  // countries: countries,
  // banks: formatBankList,
};

export const withOptions: MiddlewareFn = (props, schema) => {
  const rawOptionKey = schema?.['x-component-props']?.options;

  if (!rawOptionKey || typeof rawOptionKey !== 'string') return props;

  const resolve = optionsMap[rawOptionKey];
  const resolvedOptions = typeof resolve === 'function' ? resolve() : resolve;

  return {
    ...props,
    options: resolvedOptions,
  };
}; 