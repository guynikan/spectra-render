/**
 * Configuração de API para integração com backend
 */
export interface ApiConfig {
  /** Base URL da API (ex: https://api.exemplo.com) */
  baseUrl: string;
  /** Tenant padrão quando não especificado */
  defaultTenant?: string;
  /** Ambiente da aplicação */
  environment?: 'development' | 'staging' | 'production';
  /** Configurações de cache */
  cache?: {
    /** Tempo de cache em millisegundos (padrão: 5min) */
    staleTime?: number;
    /** Número de tentativas em caso de erro (padrão: 2) */
    retry?: number;
    /** Delay entre tentativas em millisegundos (padrão: 1000) */
    retryDelay?: number;
  };
}

/**
 * Configuração específica do Form Factory
 */
export interface FormFactoryConfig {
  /** Componentes específicos do formulário */
  components?: Record<string, any>;
  /** Middlewares específicos do formulário */
  middlewares?: any[];
}

/**
 * Configuração específica do Menu Factory
 */
export interface MenuFactoryConfig {
  /** Componentes específicos do menu */
  components?: Record<string, any>;
  /** Middlewares específicos do menu */
  middlewares?: any[];
}

/**
 * Configuração de Factories para componentes UI
 */
export interface FactoryConfig {
  /** Configurações do Form Factory */
  form?: FormFactoryConfig;
  /** Configurações do Menu Factory */
  menu?: MenuFactoryConfig;
  /** Componentes globais (compartilhados entre factories) */
  globalComponents?: Record<string, any>;
  /** Middlewares globais */
  globalMiddlewares?: any[];
}

/**
 * Configuração de debug e desenvolvimento
 */
export interface DebugConfig {
  /** Habilitar modo debug */
  enabled?: boolean;
  /** Mostrar componentes desconhecidos */
  showUnknownComponents?: boolean;
  /** Log de resolução de componentes */
  logComponentResolution?: boolean;
  /** Log de chamadas de API */
  logApiCalls?: boolean;
}

/**
 * Configuração principal unificada do Spectra Render
 */
export interface SpectraConfig {
  /** Configurações de API */
  api?: ApiConfig;
  /** Configurações de Factories */
  factories?: FactoryConfig;
  /** Configurações de debug */
  debug?: DebugConfig;
} 