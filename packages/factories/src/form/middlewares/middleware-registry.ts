import { MiddlewareFn } from './types';
import { withCpfValidation } from './with-cpf-validation';
import { withPhoneValidation } from './with-phone-validation';
import { withDateRulesToProps } from './with-date-rules-to-props';
import { withRules } from './withRules';
import { withOptions } from './with-options';

export type MiddlewareScope = 'global' | 'field';

export type MiddlewareConfig = {
  fn: MiddlewareFn;
  scope: MiddlewareScope;
  priority: number;
  condition?: (schema: any) => boolean;
  displayName?: string;
};

/**
 * Factory function para criar middleware configurado
 */
export function createMiddleware(config: {
  fn: MiddlewareFn;
  scope: MiddlewareScope;
  priority: number;
  condition?: (schema: any) => boolean;
  displayName?: string;
}): MiddlewareConfig {
  return {
    fn: config.fn,
    scope: config.scope,
    priority: config.priority,
    condition: config.condition,
    displayName: config.displayName,
  };
}

export const defaultMiddlewareRegistry: Record<string, MiddlewareConfig> = {
  withCpfValidation: createMiddleware({
    fn: withCpfValidation,
    scope: 'field',
    priority: 10,
    displayName: 'CPF Validation',
    condition: (schema) => schema?.['x-component'] === 'InputCpf',
  }),
  
  withRules: createMiddleware({
    fn: withRules,
    scope: 'field', 
    priority: 20,
    displayName: 'JEXL Rules',
    condition: (schema) => Boolean(schema?.['x-rules']),
  }),
  
  withDateRulesToProps: createMiddleware({
    fn: withDateRulesToProps,
    scope: 'field',
    priority: 30,
    displayName: 'Date Rules to Props',
    condition: (schema) => schema?.['x-component'] === 'DatePicker',
  }),
  
  withOptions: createMiddleware({
    fn: withOptions,
    scope: 'field',
    priority: 40,
    displayName: 'Options Resolver',
    condition: (schema) => Boolean(schema?.['x-component-props']?.options),
  }),
  
  withPhoneValidation: createMiddleware({
    fn: withPhoneValidation,
    scope: 'field',
    priority: 50,
    displayName: 'Phone Validation',
    condition: (schema) => schema?.['x-component'] === 'InputPhone',
  }),
};

// Registry para middlewares customizados injetados pelo cliente
const middlewareOverrides = new Map<string, MiddlewareConfig>();

/**
 * Registra um middleware customizado (injetado pelo cliente)
 */
export const registerMiddleware = (name: string, config: MiddlewareConfig) => {
  middlewareOverrides.set(name, config);
};

/**
 * Obtém o registry completo de middlewares (padrão + customizados)
 */
export const getMiddlewareRegistry = (): Record<string, MiddlewareConfig> => {
  const merged = { ...defaultMiddlewareRegistry };

  // Sobrescreve com middlewares customizados do cliente
  for (const [name, config] of Array.from(middlewareOverrides.entries())) {
    merged[name] = config;
  }

  return merged;
};

/**
 * Obtém middlewares ordenados por prioridade para um scope específico
 */
export const getMiddlewaresByScope = (
  scope: MiddlewareScope,
  schema?: any,
): MiddlewareFn[] => {
  const registry = getMiddlewareRegistry();
  
  return Object.values(registry)
    .filter((config) => config.scope === scope)
    .filter((config) => !config.condition || config.condition(schema))
    .sort((a, b) => a.priority - b.priority)
    .map((config) => config.fn);
};

/**
 * Limpa todos os middlewares customizados registrados
 * Útil para testes ou reset
 */
export const clearMiddlewareRegistry = () => {
  middlewareOverrides.clear();
}; 