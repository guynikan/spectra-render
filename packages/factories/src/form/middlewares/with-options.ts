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
  
  if (!resolve) {
    console.warn(`⚠️  withOptions: "${rawOptionKey}" not configured in optionsMap. Available keys:`, Object.keys(optionsMap));
    console.warn(`📋 Add to optionsMap: { ${rawOptionKey}: yourOptionsArrayOrFunction }`);
    
    return {
      ...props,
      options: [],
    };
  }

  try {
    const resolvedOptions = typeof resolve === 'function' ? resolve() : resolve;
    const safeOptions = Array.isArray(resolvedOptions) ? resolvedOptions : [];

    return {
      ...props,
      options: safeOptions,
    };
  } catch (error) {
    console.error(`❌ withOptions: Error resolving "${rawOptionKey}":`, error);
    
    return {
      ...props,
      options: [],
    };
  }
}; 