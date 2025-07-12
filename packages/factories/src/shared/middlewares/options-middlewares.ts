/**
 * Middlewares para opções dinâmicas e formatação
 */
import { MiddlewareFn, MiddlewareConfig, createConditionalMiddleware } from './index';

/**
 * Provedor de opções dinâmicas
 */
export type OptionsProvider = () => any[] | Promise<any[]>;

/**
 * Registro de provedores de opções
 */
export class OptionsRegistry {
  private providers: Map<string, OptionsProvider> = new Map();
  private cache: Map<string, any[]> = new Map();

  /**
   * Registra um provedor de opções
   */
  register(key: string, provider: OptionsProvider): void {
    this.providers.set(key, provider);
  }

  /**
   * Remove um provedor de opções
   */
  unregister(key: string): void {
    this.providers.delete(key);
    this.cache.delete(key);
  }

  /**
   * Obtém opções de um provedor
   */
  async getOptions(key: string): Promise<any[]> {
    // Verifica cache primeiro
    if (this.cache.has(key)) {
      return this.cache.get(key)!;
    }

    const provider = this.providers.get(key);
    if (!provider) {
      console.warn(`Provedor de opções '${key}' não encontrado`);
      return [];
    }

    try {
      const options = await provider();
      this.cache.set(key, options);
      return options;
    } catch (error) {
      console.error(`Erro ao obter opções para '${key}':`, error);
      return [];
    }
  }

  /**
   * Obtém opções de forma síncrona (apenas se estiver em cache)
   */
  getOptionsSync(key: string): any[] {
    return this.cache.get(key) || [];
  }

  /**
   * Limpa o cache de opções
   */
  clearCache(key?: string): void {
    if (key) {
      this.cache.delete(key);
    } else {
      this.cache.clear();
    }
  }

  /**
   * Lista todos os provedores registrados
   */
  listProviders(): string[] {
    return Array.from(this.providers.keys());
  }
}

/**
 * Registro global de opções
 */
export const globalOptionsRegistry = new OptionsRegistry();

/**
 * Middleware para opções dinâmicas
 */
export const optionsMiddleware: MiddlewareConfig = createConditionalMiddleware(
  'options',
  (schema) => {
    const optionsKey = schema?.['x-component-props']?.options;
    return optionsKey && typeof optionsKey === 'string';
  },
  (props, schema, context) => {
    const optionsKey = schema?.['x-component-props']?.options;
    
    if (!optionsKey || typeof optionsKey !== 'string') {
      return props;
    }

    // Tenta obter opções do cache primeiro
    const cachedOptions = globalOptionsRegistry.getOptionsSync(optionsKey);
    
    return {
      ...props,
      options: cachedOptions,
    };
  },
  5 // Prioridade baixa para executar cedo
);

/**
 * Middleware para formatação de data
 */
export const dateFormattingMiddleware: MiddlewareConfig = createConditionalMiddleware(
  'date-formatting',
  (schema) => schema?.['x-component'] === 'DatePicker',
  (props, schema, context) => {
    const rules = props.rules || {};
    const newProps = { ...props };

    // Processa minDate e maxDate se existirem
    if (rules.minDate) {
      newProps.minDate = new Date(rules.minDate);
    }

    if (rules.maxDate) {
      newProps.maxDate = new Date(rules.maxDate);
    }

    return newProps;
  },
  15
);

/**
 * Middleware para máscaras customizadas
 */
export interface MaskConfig {
  componentName: string;
  mask: string;
  priority?: number;
}

export function createMaskMiddleware(config: MaskConfig): MiddlewareConfig {
  return createConditionalMiddleware(
    `mask-${config.componentName}`,
    (schema) => schema?.['x-component'] === config.componentName,
    (props, schema, context) => ({
      ...props,
      mask: props.mask || config.mask,
    }),
    config.priority || 20
  );
}

/**
 * Middleware para propriedades condicionais
 */
export interface ConditionalPropsConfig {
  name: string;
  condition: (schema: any, context: any) => boolean;
  props: Record<string, any> | ((schema: any, context: any) => Record<string, any>);
  priority?: number;
}

export function createConditionalPropsMiddleware(
  config: ConditionalPropsConfig
): MiddlewareConfig {
  return createConditionalMiddleware(
    config.name,
    config.condition,
    (props, schema, context) => {
      const additionalProps = typeof config.props === 'function' 
        ? config.props(schema, context) 
        : config.props;

      return {
        ...props,
        ...additionalProps,
      };
    },
    config.priority
  );
}

/**
 * Provedores de opções padrão
 */
export const standardOptionsProviders = {
  // Exemplo de países
  countries: () => [
    { value: 'BR', label: 'Brasil' },
    { value: 'US', label: 'Estados Unidos' },
    { value: 'CA', label: 'Canadá' },
    { value: 'MX', label: 'México' },
  ],

  // Exemplo de estados brasileiros
  states: () => [
    { value: 'SP', label: 'São Paulo' },
    { value: 'RJ', label: 'Rio de Janeiro' },
    { value: 'MG', label: 'Minas Gerais' },
    { value: 'RS', label: 'Rio Grande do Sul' },
    { value: 'PR', label: 'Paraná' },
    { value: 'SC', label: 'Santa Catarina' },
    { value: 'DF', label: 'Distrito Federal' },
  ],

  // Exemplo de gêneros
  genders: () => [
    { value: 'M', label: 'Masculino' },
    { value: 'F', label: 'Feminino' },
    { value: 'O', label: 'Outro' },
  ],

  // Exemplo de status
  status: () => [
    { value: 'active', label: 'Ativo' },
    { value: 'inactive', label: 'Inativo' },
    { value: 'pending', label: 'Pendente' },
  ],
};

/**
 * Função para registrar provedores padrão
 */
export function registerStandardOptionsProviders(): void {
  Object.entries(standardOptionsProviders).forEach(([key, provider]) => {
    globalOptionsRegistry.register(key, provider);
  });
}

/**
 * Middlewares de formatação pré-configurados
 */
export const currencyMaskMiddleware = createMaskMiddleware({
  componentName: 'InputCurrency',
  mask: '000.000.000,00',
  priority: 20,
});

export const cepMaskMiddleware = createMaskMiddleware({
  componentName: 'InputCep',
  mask: '00000-000',
  priority: 20,
});

/**
 * Conjunto de middlewares de opções padrão
 */
export const standardOptionsMiddlewares = [
  optionsMiddleware,
  dateFormattingMiddleware,
  currencyMaskMiddleware,
  cepMaskMiddleware,
]; 