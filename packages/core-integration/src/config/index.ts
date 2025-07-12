import { SpectraConfig } from '../types';
import { validateSpectraConfig, createConfigFromEnv } from './validation';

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
 * Configura o Spectra globalmente com validação robusta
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
 * 
 * @example Configuração a partir de variáveis de ambiente
 * ```typescript
 * configureSpectraFromEnv(process.env, {
 *   baseUrl: 'https://api.fallback.com', // fallback obrigatório
 * });
 * ```
 */
export function configureSpectra(config: SpectraConfig): void {
  // Validação completa usando Zod
  const validatedConfig = validateSpectraConfig(config);
  
  // Merge com configuração padrão
  globalConfig = {
    ...defaultConfig,
    ...validatedConfig,
    cache: {
      ...defaultConfig.cache,
      ...validatedConfig.cache,
    },
  };

  if (globalConfig.debug) {
    console.log('Spectra configurado:', globalConfig);
  }
}

/**
 * Configura o Spectra a partir de variáveis de ambiente
 * 
 * @param env - Objeto com variáveis de ambiente (ex: process.env)
 * @param fallbacks - Configuração de fallback obrigatória (pelo menos baseUrl)
 * 
 * @example
 * ```typescript
 * // Variáveis de ambiente:
 * // SPECTRA_BASE_URL=https://api.prod.com
 * // SPECTRA_DEFAULT_TENANT=vanilla
 * // SPECTRA_ENVIRONMENT=production
 * // SPECTRA_DEBUG=false
 * 
 * configureSpectraFromEnv(process.env, {
 *   baseUrl: 'https://api.fallback.com', // usado se SPECTRA_BASE_URL não estiver definido
 * });
 * ```
 */
export function configureSpectraFromEnv(
  env: Record<string, string | undefined>, 
  fallbacks: SpectraConfig
): void {
  const envConfig = createConfigFromEnv(env);
  
  // Merge: env configs têm prioridade sobre fallbacks
  const finalConfig: SpectraConfig = {
    ...fallbacks,
    ...envConfig,
    cache: {
      ...fallbacks.cache,
      ...envConfig.cache,
    },
  };
  
  configureSpectra(finalConfig);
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