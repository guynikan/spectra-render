/**
 * Sistema de plugins extensível para Spectra Render
 */

/**
 * Contexto disponível para plugins
 */
export interface PluginContext {
  /** Dados do esquema do componente */
  schema: any;
  /** Props atuais do componente */
  props: Record<string, any>;
  /** Estado do formulário */
  formState: Record<string, any>;
  /** Contexto externo */
  externalContext: Record<string, any>;
  /** Sistema de debug */
  debug?: {
    isEnabled: boolean;
    buffer: { add: (entry: any) => void };
  };
}

/**
 * Interface base para plugins
 */
export interface Plugin {
  /** Nome único do plugin */
  name: string;
  /** Versão do plugin */
  version: string;
  /** Descrição do plugin */
  description?: string;
  /** Dependências do plugin */
  dependencies?: string[];
  /** Função de inicialização */
  initialize?: (context: PluginContext) => void | Promise<void>;
  /** Função de limpeza */
  cleanup?: () => void | Promise<void>;
}

/**
 * Plugin para componentes
 */
export interface ComponentPlugin extends Plugin {
  type: 'component';
  /** Componente React */
  component: React.ComponentType<any>;
  /** Props padrão do componente */
  defaultProps?: Record<string, any>;
  /** Renderer customizado */
  renderer?: React.ComponentType<any>;
  /** Condições para aplicar o plugin */
  condition?: (schema: any, context: PluginContext) => boolean;
}

/**
 * Plugin para validadores
 */
export interface ValidatorPlugin extends Plugin {
  type: 'validator';
  /** Função de validação */
  validate: (value: any, context: PluginContext) => boolean | string | Promise<boolean | string>;
  /** Condições para aplicar o validator */
  condition?: (schema: any, context: PluginContext) => boolean;
}

/**
 * Plugin para formatadores
 */
export interface FormatterPlugin extends Plugin {
  type: 'formatter';
  /** Função de formatação */
  format: (value: any, context: PluginContext) => any;
  /** Condições para aplicar o formatter */
  condition?: (schema: any, context: PluginContext) => boolean;
}

/**
 * Plugin para middlewares
 */
export interface MiddlewarePlugin extends Plugin {
  type: 'middleware';
  /** Função de middleware */
  middleware: (props: Record<string, any>, schema: any, context: PluginContext) => Record<string, any>;
  /** Prioridade do middleware */
  priority?: number;
  /** Condições para aplicar o middleware */
  condition?: (schema: any, context: PluginContext) => boolean;
}

/**
 * Union type para todos os tipos de plugins
 */
export type AnyPlugin = ComponentPlugin | ValidatorPlugin | FormatterPlugin | MiddlewarePlugin;

/**
 * Registro de plugins
 */
export class PluginRegistry {
  private plugins: Map<string, AnyPlugin> = new Map();
  private initialized: Set<string> = new Set();

  /**
   * Registra um plugin
   */
  register(plugin: AnyPlugin): void {
    // Verifica dependências
    if (plugin.dependencies) {
      for (const dep of plugin.dependencies) {
        if (!this.plugins.has(dep)) {
          throw new Error(`Plugin '${plugin.name}' depends on '${dep}' which is not registered`);
        }
      }
    }

    this.plugins.set(plugin.name, plugin);
  }

  /**
   * Remove um plugin
   */
  unregister(name: string): void {
    const plugin = this.plugins.get(name);
    if (plugin) {
      // Executa cleanup se existe
      if (plugin.cleanup) {
        plugin.cleanup();
      }
      this.plugins.delete(name);
      this.initialized.delete(name);
    }
  }

  /**
   * Obtém um plugin por nome
   */
  get(name: string): AnyPlugin | undefined {
    return this.plugins.get(name);
  }

  /**
   * Lista todos os plugins registrados
   */
  list(): AnyPlugin[] {
    return Array.from(this.plugins.values());
  }

  /**
   * Lista plugins por tipo
   */
  listByType<T extends AnyPlugin['type']>(type: T): Extract<AnyPlugin, { type: T }>[] {
    return this.list().filter(plugin => plugin.type === type) as Extract<AnyPlugin, { type: T }>[];
  }

  /**
   * Inicializa um plugin
   */
  async initialize(name: string, context: PluginContext): Promise<void> {
    if (this.initialized.has(name)) {
      return;
    }

    const plugin = this.plugins.get(name);
    if (!plugin) {
      throw new Error(`Plugin '${name}' not found`);
    }

    // Inicializa dependências primeiro
    if (plugin.dependencies) {
      for (const dep of plugin.dependencies) {
        await this.initialize(dep, context);
      }
    }

    // Inicializa o plugin
    if (plugin.initialize) {
      await plugin.initialize(context);
    }

    this.initialized.add(name);
  }

  /**
   * Inicializa todos os plugins
   */
  async initializeAll(context: PluginContext): Promise<void> {
    for (const plugin of this.plugins.values()) {
      await this.initialize(plugin.name, context);
    }
  }

  /**
   * Verifica se um plugin está registrado
   */
  has(name: string): boolean {
    return this.plugins.has(name);
  }

  /**
   * Limpa todos os plugins
   */
  clear(): void {
    for (const plugin of this.plugins.values()) {
      if (plugin.cleanup) {
        plugin.cleanup();
      }
    }
    this.plugins.clear();
    this.initialized.clear();
  }
}

/**
 * Registro global de plugins
 */
export const globalPluginRegistry = new PluginRegistry();

/**
 * Utilitário para criar plugin de componente
 */
export function createComponentPlugin(
  name: string,
  version: string,
  component: React.ComponentType<any>,
  options: Partial<ComponentPlugin> = {}
): ComponentPlugin {
  return {
    name,
    version,
    type: 'component',
    component,
    ...options,
  };
}

/**
 * Utilitário para criar plugin de validador
 */
export function createValidatorPlugin(
  name: string,
  version: string,
  validate: ValidatorPlugin['validate'],
  options: Partial<ValidatorPlugin> = {}
): ValidatorPlugin {
  return {
    name,
    version,
    type: 'validator',
    validate,
    ...options,
  };
}

/**
 * Utilitário para criar plugin de formatador
 */
export function createFormatterPlugin(
  name: string,
  version: string,
  format: FormatterPlugin['format'],
  options: Partial<FormatterPlugin> = {}
): FormatterPlugin {
  return {
    name,
    version,
    type: 'formatter',
    format,
    ...options,
  };
}

/**
 * Utilitário para criar plugin de middleware
 */
export function createMiddlewarePlugin(
  name: string,
  version: string,
  middleware: MiddlewarePlugin['middleware'],
  options: Partial<MiddlewarePlugin> = {}
): MiddlewarePlugin {
  return {
    name,
    version,
    type: 'middleware',
    middleware,
    ...options,
  };
}

/**
 * Hook para carregar plugins dinamicamente
 */
export function loadPlugin(plugin: AnyPlugin): void {
  globalPluginRegistry.register(plugin);
}

/**
 * Hook para carregar múltiplos plugins
 */
export function loadPlugins(plugins: AnyPlugin[]): void {
  plugins.forEach(plugin => loadPlugin(plugin));
}

/**
 * Utilitário para criar plugin condicional
 */
export function createConditionalPlugin<T extends AnyPlugin>(
  basePlugin: T,
  condition: (schema: any, context: PluginContext) => boolean
): T {
  return {
    ...basePlugin,
    condition,
  };
}

/**
 * Gerenciador de plugins para componentes específicos
 */
export class ComponentPluginManager {
  private registry: PluginRegistry;

  constructor(registry: PluginRegistry = globalPluginRegistry) {
    this.registry = registry;
  }

  /**
   * Aplica plugins de componente a um schema
   */
  applyComponentPlugins(schema: any, context: PluginContext): React.ComponentType<any> | null {
    const componentPlugins = this.registry.listByType('component');
    
    for (const plugin of componentPlugins) {
      if (!plugin.condition || plugin.condition(schema, context)) {
        return plugin.component;
      }
    }

    return null;
  }

  /**
   * Aplica plugins de validação a um valor
   */
  async applyValidatorPlugins(value: any, schema: any, context: PluginContext): Promise<string | true> {
    const validatorPlugins = this.registry.listByType('validator');
    
    for (const plugin of validatorPlugins) {
      if (!plugin.condition || plugin.condition(schema, context)) {
        const result = await plugin.validate(value, context);
        if (result !== true) {
          return typeof result === 'string' ? result : 'Validation failed';
        }
      }
    }

    return true;
  }

  /**
   * Aplica plugins de formatação a um valor
   */
  applyFormatterPlugins(value: any, schema: any, context: PluginContext): any {
    const formatterPlugins = this.registry.listByType('formatter');
    
    let formattedValue = value;
    for (const plugin of formatterPlugins) {
      if (!plugin.condition || plugin.condition(schema, context)) {
        formattedValue = plugin.format(formattedValue, context);
      }
    }

    return formattedValue;
  }

  /**
   * Aplica plugins de middleware a props
   */
  applyMiddlewarePlugins(props: Record<string, any>, schema: any, context: PluginContext): Record<string, any> {
    const middlewarePlugins = this.registry.listByType('middleware')
      .sort((a, b) => (a.priority || 0) - (b.priority || 0));
    
    let processedProps = props;
    for (const plugin of middlewarePlugins) {
      if (!plugin.condition || plugin.condition(schema, context)) {
        processedProps = plugin.middleware(processedProps, schema, context);
      }
    }

    return processedProps;
  }
}

/**
 * Gerenciador global de plugins
 */
export const globalPluginManager = new ComponentPluginManager(); 