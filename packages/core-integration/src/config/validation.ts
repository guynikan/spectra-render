import { z } from 'zod';
import { SpectraConfig } from '../types';

/**
 * Schema de validação para a configuração do Spectra usando Zod
 */
const SpectraConfigSchema = z.object({
  /** Base URL da API - obrigatório e deve ser uma URL válida */
  baseUrl: z.string().url('baseUrl deve ser uma URL válida (http/https)'),
  
  /** Tenant padrão - opcional */
  defaultTenant: z.string().optional(),
  
  /** Ambiente da aplicação - opcional, com valores específicos */
  environment: z.enum(['development', 'staging', 'production']).optional(),
  
  /** Configurações de cache - opcional */
  cache: z.object({
    /** Tempo de cache em millisegundos */
    staleTime: z.number().min(0, 'staleTime deve ser maior ou igual a 0').optional(),
    /** Número de tentativas em caso de erro */
    retry: z.number().min(0, 'retry deve ser maior ou igual a 0').optional(),
    /** Delay entre tentativas em millisegundos */
    retryDelay: z.number().min(0, 'retryDelay deve ser maior ou igual a 0').optional(),
  }).optional(),
  
  /** Habilitar debug mode - opcional */
  debug: z.boolean().optional(),
});

/**
 * Valida a configuração do Spectra
 * 
 * @param config - Configuração a ser validada
 * @returns Configuração validada
 * @throws Error se a configuração for inválida
 */
export function validateSpectraConfig(config: unknown): SpectraConfig {
  try {
    return SpectraConfigSchema.parse(config);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorMessages = error.errors.map(err => 
        `${err.path.join('.')}: ${err.message}`
      ).join(', ');
      
      throw new Error(`Configuração do Spectra inválida: ${errorMessages}`);
    }
    
    throw new Error(`Erro desconhecido na validação da configuração: ${error}`);
  }
}

/**
 * Valida parcialmente a configuração (permite campos opcionais)
 * 
 * @param config - Configuração parcial a ser validada
 * @returns Configuração validada
 */
export function validatePartialSpectraConfig(config: unknown): Partial<SpectraConfig> {
  try {
    return SpectraConfigSchema.partial().parse(config);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorMessages = error.errors.map(err => 
        `${err.path.join('.')}: ${err.message}`
      ).join(', ');
      
      throw new Error(`Configuração parcial do Spectra inválida: ${errorMessages}`);
    }
    
    throw new Error(`Erro desconhecido na validação da configuração parcial: ${error}`);
  }
}

/**
 * Verifica se uma configuração é válida sem lançar erro
 * 
 * @param config - Configuração a ser verificada
 * @returns true se válida, false caso contrário
 */
export function isValidSpectraConfig(config: unknown): config is SpectraConfig {
  try {
    SpectraConfigSchema.parse(config);
    return true;
  } catch {
    return false;
  }
}

/**
 * Schema para variáveis de ambiente relacionadas ao Spectra
 */
const SpectraEnvSchema = z.object({
  SPECTRA_BASE_URL: z.string().url().optional(),
  SPECTRA_DEFAULT_TENANT: z.string().optional(),
  SPECTRA_ENVIRONMENT: z.enum(['development', 'staging', 'production']).optional(),
  SPECTRA_CACHE_STALE_TIME: z.string().transform(val => parseInt(val, 10)).optional(),
  SPECTRA_CACHE_RETRY: z.string().transform(val => parseInt(val, 10)).optional(),
  SPECTRA_DEBUG: z.string().transform(val => val === 'true').optional(),
});

/**
 * Cria configuração a partir de variáveis de ambiente
 * 
 * @param env - Objeto com variáveis de ambiente (ex: process.env)
 * @returns Configuração parcial baseada nas variáveis de ambiente
 */
export function createConfigFromEnv(env: Record<string, string | undefined>): Partial<SpectraConfig> {
  try {
    const validatedEnv = SpectraEnvSchema.parse(env);
    
    const config: Partial<SpectraConfig> = {};
    
    if (validatedEnv.SPECTRA_BASE_URL) {
      config.baseUrl = validatedEnv.SPECTRA_BASE_URL;
    }
    
    if (validatedEnv.SPECTRA_DEFAULT_TENANT) {
      config.defaultTenant = validatedEnv.SPECTRA_DEFAULT_TENANT;
    }
    
    if (validatedEnv.SPECTRA_ENVIRONMENT) {
      config.environment = validatedEnv.SPECTRA_ENVIRONMENT;
    }
    
    if (validatedEnv.SPECTRA_DEBUG !== undefined) {
      config.debug = validatedEnv.SPECTRA_DEBUG;
    }
    
    // Monta configuração de cache se alguma variável estiver presente
    if (validatedEnv.SPECTRA_CACHE_STALE_TIME || validatedEnv.SPECTRA_CACHE_RETRY) {
      config.cache = {};
      
      if (validatedEnv.SPECTRA_CACHE_STALE_TIME) {
        config.cache.staleTime = validatedEnv.SPECTRA_CACHE_STALE_TIME;
      }
      
      if (validatedEnv.SPECTRA_CACHE_RETRY) {
        config.cache.retry = validatedEnv.SPECTRA_CACHE_RETRY;
      }
    }
    
    return config;
  } catch (error) {
    console.warn('Erro ao processar variáveis de ambiente do Spectra:', error);
    return {};
  }
} 