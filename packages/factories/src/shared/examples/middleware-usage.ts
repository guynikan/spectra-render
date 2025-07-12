/**
 * Exemplos de uso dos middlewares e plugins
 */
import {
  MiddlewarePipeline,
  defaultMiddlewarePipeline,
  createConditionalMiddleware,
  createComponentMiddleware,
  standardValidationMiddlewares,
  standardOptionsMiddlewares,
  globalOptionsRegistry,
  registerStandardOptionsProviders,
  globalPluginRegistry,
  createValidatorPlugin,
  createFormatterPlugin,
  loadPlugin,
} from '../index';

/**
 * Exemplo 1: Configuração básica de middlewares
 */
export function setupBasicMiddlewares() {
  // Registra middlewares de validação padrão
  standardValidationMiddlewares.forEach(middleware => {
    defaultMiddlewarePipeline.add(middleware);
  });

  // Registra middlewares de opções padrão
  standardOptionsMiddlewares.forEach(middleware => {
    defaultMiddlewarePipeline.add(middleware);
  });

  // Registra provedores de opções padrão
  registerStandardOptionsProviders();
}

/**
 * Exemplo 2: Criando middleware personalizado
 */
export function createCustomMiddleware() {
  // Middleware para adicionar placeholder automático
  const placeholderMiddleware = createConditionalMiddleware(
    'auto-placeholder',
    (schema) => schema?.['x-component']?.includes('Input'),
    (props, schema, context) => {
      if (!props.placeholder && schema?.title) {
        return {
          ...props,
          placeholder: `Digite ${schema.title.toLowerCase()}...`,
        };
      }
      return props;
    },
    5
  );

  // Middleware para campos obrigatórios
  const requiredFieldMiddleware = createConditionalMiddleware(
    'required-field',
    (schema) => schema?.required === true,
    (props, schema, context) => ({
      ...props,
      required: true,
      label: props.label ? `${props.label} *` : undefined,
    }),
    10
  );

  // Adiciona ao pipeline
  defaultMiddlewarePipeline.add(placeholderMiddleware);
  defaultMiddlewarePipeline.add(requiredFieldMiddleware);
}

/**
 * Exemplo 3: Registrando provedores de opções customizados
 */
export function setupCustomOptionsProviders() {
  // Provedor para profissões
  globalOptionsRegistry.register('professions', () => [
    { value: 'developer', label: 'Desenvolvedor' },
    { value: 'designer', label: 'Designer' },
    { value: 'manager', label: 'Gerente' },
    { value: 'analyst', label: 'Analista' },
  ]);

  // Provedor para departamentos
  globalOptionsRegistry.register('departments', () => [
    { value: 'tech', label: 'Tecnologia' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'sales', label: 'Vendas' },
    { value: 'hr', label: 'Recursos Humanos' },
  ]);

  // Provedor assíncrono para cidades
  globalOptionsRegistry.register('cities', async () => {
    // Simula chamada à API
    return new Promise(resolve => {
      setTimeout(() => {
        resolve([
          { value: 'sp', label: 'São Paulo' },
          { value: 'rj', label: 'Rio de Janeiro' },
          { value: 'bh', label: 'Belo Horizonte' },
        ]);
      }, 100);
    });
  });
}

/**
 * Exemplo 4: Criando plugins customizados
 */
export function setupCustomPlugins() {
  // Plugin de validação para idade
  const ageValidatorPlugin = createValidatorPlugin(
    'age-validator',
    '1.0.0',
    (value, context) => {
      const age = parseInt(value);
      if (isNaN(age)) return 'Idade deve ser um número';
      if (age < 0) return 'Idade não pode ser negativa';
      if (age > 150) return 'Idade não pode ser maior que 150';
      return true;
    },
    {
      condition: (schema) => schema?.['x-component'] === 'InputAge',
      description: 'Validador de idade',
    }
  );

  // Plugin de formatação para moeda
  const currencyFormatterPlugin = createFormatterPlugin(
    'currency-formatter',
    '1.0.0',
    (value, context) => {
      if (typeof value !== 'number') return value;
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
      }).format(value);
    },
    {
      condition: (schema) => schema?.['x-component'] === 'InputCurrency',
      description: 'Formatador de moeda brasileira',
    }
  );

  // Registra os plugins
  loadPlugin(ageValidatorPlugin);
  loadPlugin(currencyFormatterPlugin);
}

/**
 * Exemplo 5: Pipeline de middlewares personalizado
 */
export function createCustomPipeline() {
  const customPipeline = new MiddlewarePipeline();

  // Middleware para logging
  const loggingMiddleware = createConditionalMiddleware(
    'logging',
    () => true, // Aplica a todos
    (props, schema, context) => {
      if (context.debug?.isEnabled) {
        console.log('Processing component:', schema?.['x-component'], props);
      }
      return props;
    },
    1 // Prioridade alta para executar primeiro
  );

  // Middleware para temas
  const themeMiddleware = createConditionalMiddleware(
    'theme',
    (schema) => schema?.['x-theme'],
    (props, schema, context) => {
      const theme = schema?.['x-theme'];
      return {
        ...props,
        className: `${props.className || ''} theme-${theme}`.trim(),
      };
    },
    50 // Prioridade baixa para executar por último
  );

  customPipeline.add(loggingMiddleware);
  customPipeline.add(themeMiddleware);

  return customPipeline;
}

/**
 * Exemplo 6: Uso em componente
 */
export function useMiddlewareInComponent() {
  const exampleSchema = {
    'x-component': 'InputCpf',
    'x-component-props': {
      label: 'CPF',
    },
    required: true,
  };

  const context = {
    formState: {},
    externalContext: {},
    debug: {
      isEnabled: true,
      buffer: { add: (entry: any) => console.log('Debug:', entry) },
    },
  };

  const baseProps = {
    name: 'cpf',
    label: 'CPF',
  };

  // Aplica middlewares
  const processedProps = defaultMiddlewarePipeline.apply(
    baseProps,
    exampleSchema,
    context
  );

  console.log('Props processadas:', processedProps);
  // Resultado: { name: 'cpf', label: 'CPF *', mask: '000.000.000-00', rules: {...} }
}

/**
 * Exemplo 7: Configuração completa
 */
export function setupCompleteMiddlewareSystem() {
  // 1. Configura middlewares básicos
  setupBasicMiddlewares();

  // 2. Adiciona middlewares customizados
  createCustomMiddleware();

  // 3. Configura provedores de opções
  setupCustomOptionsProviders();

  // 4. Configura plugins
  setupCustomPlugins();

  console.log('Sistema de middlewares configurado com sucesso!');
  console.log('Middlewares registrados:', defaultMiddlewarePipeline.getMiddlewares().length);
  console.log('Plugins registrados:', globalPluginRegistry.list().length);
  console.log('Provedores de opções:', globalOptionsRegistry.listProviders());
} 