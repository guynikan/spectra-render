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
 * Configuração principal unificada do Spectra Render
 */
export interface SpectraConfig {
  /** Configurações de API */
  api?: ApiConfig;
} 