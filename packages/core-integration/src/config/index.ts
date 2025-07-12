import { SpectraConfig } from '../types';

/**
 * Configuração global do Spectra
 */
let globalConfig: SpectraConfig | null = null;

/**
 * Configuração padrão do Spectra
 */
const defaultConfig: Partial<SpectraConfig> = {
  environment: 'development',
  cache: {
    staleTime: 5 * 60 * 1000, // 5 minutos
    retry: 2,
    retryDelay: 1000,
  },
  debug: false,
};

/**
 * Configura o Spectra globalmente
 * 
 * @example
 * ```typescript
 * import { configureSpectra } from '@spectra-render/core-integration';
 * 
 * configureSpectra({
 *   baseUrl: 'https://api.exemplo.com',
 *   defaultTenant: 'vanilla',
 *   environment: 'production',
 *   cache: {
 *     staleTime: 10 * 60 * 1000, // 10 minutos
 *     retry: 3,
 *   },
 *   debug: false,
 * });
 * ```
 */
export function configureSpectra(config: SpectraConfig): void {
  // Validação básica
  if (!config.baseUrl) {
    throw new Error('configureSpectra: baseUrl é obrigatório');
  }

  if (!config.baseUrl.startsWith('http')) {
    throw new Error('configureSpectra: baseUrl deve ser uma URL válida (http/https)');
  }

  // Merge com configuração padrão
  globalConfig = {
    ...defaultConfig,
    ...config,
    cache: {
      ...defaultConfig.cache,
      ...config.cache,
    },
  };

  if (globalConfig.debug) {
    console.log('Spectra configurado:', globalConfig);
  }
}

/**
 * Hook interno para acessar a configuração global
 * 
 * @internal
 */
export function useSpectraConfig(): SpectraConfig {
  if (!globalConfig) {
    throw new Error(
      'Spectra não foi configurado. Chame configureSpectra() uma vez na raiz da aplicação.'
    );
  }
  return globalConfig;
}

/**
 * Retorna a configuração atual (para debug)
 * 
 * @returns A configuração atual ou null se não configurado
 */
export function getSpectraConfig(): SpectraConfig | null {
  return globalConfig;
}

/**
 * Reseta a configuração (útil para testes)
 * 
 * @internal
 */
export function resetSpectraConfig(): void {
  globalConfig = null;
}

/**
 * Endpoints conhecidos que são construídos a partir do baseUrl
 */
export function getApiEndpoints(baseUrl: string) {
  // Remove trailing slash se existir
  const cleanBaseUrl = baseUrl.replace(/\/$/, '');
  
  return {
    segmentsAvailable: `${cleanBaseUrl}/configuration/segments/available`,
    schemaByContext: `${cleanBaseUrl}/configuration/by-context`,
  };
} 