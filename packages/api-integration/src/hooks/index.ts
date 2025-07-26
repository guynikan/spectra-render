import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { 
  UserSegmentValues, 
  SegmentGUIDs, 
  UseAvailableSegmentsReturn,
  UseSchemaByContextReturn,
  UseSchemaFactoryReturn,
  FactoryType,
  SchemaConfig,
  SchemaByContextParams
} from '../types';
// import { getSpectraConfig } from '@vntrx/spectra-render-core'; // TODO: Phase 6 - Replace with context-based config
import { fetchSegmentsAvailable, fetchSchemaByContext } from '../services';

/**
 * Hook para obter os GUIDs dos segments disponíveis
 * 
 * @param segmentValues - Valores dos segments do usuário (pode ser null)
 * @returns GUIDs dos segments, loading e error
 */
export function useAvailableSegments(
  segmentValues: UserSegmentValues | null,
): UseAvailableSegmentsReturn {
  // const config = getSpectraConfig(); // TODO: Phase 6 - Replace with context-based config
  // const { baseUrl, defaultTenant, cache } = config.api || {};
  const baseUrl = null; // TODO: Phase 6 - Get from context
  const defaultTenant = null; // TODO: Phase 6 - Get from context
  const cache = { staleTime: 5000, retry: 3, retryDelay: 1000 }; // TODO: Phase 6 - Get from context
  
  if (!baseUrl) {
    throw new Error('baseUrl is required in the API configuration');
  }
  
  const query = useQuery({
    queryKey: ['segments-available', baseUrl],
    queryFn: () => fetchSegmentsAvailable(baseUrl),
    staleTime: cache?.staleTime,
    retry: cache?.retry,
    retryDelay: cache?.retryDelay,
    refetchOnMount: false,
  });

  // Extrai valores primitivos para dependências estáveis
  const tenant = segmentValues?.tenant;
  const role = segmentValues?.role;
  const status = segmentValues?.status;
  const plan = segmentValues?.plan;
  const locale = segmentValues?.locale;

  const segmentGUIDs = useMemo((): SegmentGUIDs | null => {
    if (!query.data) {
      return null;
    }

    // Se não temos segmentValues, tentamos usar o defaultTenant
    if (!tenant) {
      if (!defaultTenant) {
        return null;
      }
      
      // Buscar GUID do defaultTenant se disponível na API
      const tenantSegments = (query.data as any).tenant;
      if (tenantSegments) {
        const tenantSegment = tenantSegments.find((s: any) => s.value === defaultTenant);
        if (tenantSegment) {
          return [tenantSegment.id];
        }
      }
      console.warn(`useAvailableSegments: GUID não encontrado para defaultTenant: ${defaultTenant}`);
      return null;
    }

    // Se temos segmentValues completos, processa normalmente
    const foundGUIDs: SegmentGUIDs = [];
    
    if (tenant) {
      const tenantSegments = (query.data as any).tenant;
      if (tenantSegments) {
        const tenantSegment = tenantSegments.find((s: any) => s.value === tenant);
        if (tenantSegment) {
          foundGUIDs.push(tenantSegment.id);
        }
      }
    }
    
    if (role) {
      const roleSegments = (query.data as any).role;
      if (roleSegments) {
        const roleSegment = roleSegments.find((s: any) => s.value === role);
        if (roleSegment) {
          foundGUIDs.push(roleSegment.id);
        }
      }
    }
    
    if (status) {
      const statusSegments = (query.data as any).status;
      if (statusSegments) {
        const statusSegment = statusSegments.find((s: any) => s.value === status);
        if (statusSegment) {
          foundGUIDs.push(statusSegment.id);
        }
      }
    }
    
    if (plan) {
      const planSegments = (query.data as any).plan;
      if (planSegments) {
        const planSegment = planSegments.find((s: any) => s.value === plan);
        if (planSegment) {
          foundGUIDs.push(planSegment.id);
        }
      }
    }
    
    if (locale) {
      const localeSegments = (query.data as any).locale;
      if (localeSegments) {
        const localeSegment = localeSegments.find((s: any) => s.value === locale);
        if (localeSegment) {
          foundGUIDs.push(localeSegment.id);
        }
      }
    }
    
    return foundGUIDs.length > 0 ? foundGUIDs : null;
  }, [tenant, role, status, plan, locale, query.data, defaultTenant]);

  return {
    segmentGUIDs,
    loading: query.isLoading,
    error: query.error?.message || null,
  };
}

/**
 * Hook para obter schema por contexto
 * 
 * @param params - Parâmetros para buscar o schema
 * @returns Schemas organizados por tipo e slug
 */
export function useSchemaByContext(
  params: SchemaByContextParams | null,
): UseSchemaByContextReturn {
  // const config = getSpectraConfig(); // TODO: Phase 6 - Replace with context-based config
  // const { baseUrl, cache } = config.api || {};
  const baseUrl = null; // TODO: Phase 6 - Get from context
  const cache = { staleTime: 5000, retry: 3, retryDelay: 1000 }; // TODO: Phase 6 - Get from context
  
  if (!baseUrl) {
    throw new Error('baseUrl is required in the API configuration');
  }
  
  const query = useQuery({
    queryKey: [
      'schema-by-context',
      baseUrl,
      params?.configurationType,
      params?.module,
      params?.configurationSlug,
      params?.segmentGUIDs,
    ],
    queryFn: async () => {
      if (!params) {
        throw new Error('Parâmetros não fornecidos');
      }
      return fetchSchemaByContext(baseUrl, params);
    },
    enabled: !!params && !!params.segmentGUIDs && params.segmentGUIDs.length > 0,
    staleTime: cache?.staleTime,
    retry: cache?.retry,
    retryDelay: cache?.retryDelay,
    refetchOnMount: false,
  });

  const schemas = useMemo(() => {
    if (query.error) {
      console.error('Erro ao carregar schema:', query.error);
      return null;
    }

    if (!query.data) {
      return null;
    }

    return extractSchemasFromResponse(query.data, params);
  }, [query.data, query.error, params]);

  const hasSchemas =
    !!schemas && Object.keys(schemas).length > 0 && !query.isLoading && !query.error;

  return {
    schemas,
    hasSchemas,
  };
}

/**
 * Hook principal para abstrair o fluxo completo de obtenção de schemas dinâmicos
 * 
 * @param factoryType - Tipo de factory ('form', 'menu', 'dashboard', 'feature_flags')
 * @param config - Configuração do schema (module, configurationSlug)
 * @param segmentValues - Valores dos segments do usuário (opcional)
 * @returns Dados do schema ou null se loading/error
 */
export function useSchemaFactory<T = any>(
  factoryType: FactoryType,
  config: SchemaConfig,
  segmentValues?: UserSegmentValues | null,
): UseSchemaFactoryReturn<T> {
  // 1. Descobrir GUIDs dos segments disponíveis
  const {
    segmentGUIDs,
    loading: segmentsLoading,
    error: segmentsError,
  } = useAvailableSegments(segmentValues || null);

  // 2. Buscar schema baseado no contexto (apenas se temos GUIDs)
  const schemaParams = useMemo(() => {
    if (!segmentGUIDs || segmentGUIDs.length === 0) {
      return null;
    }

    return {
      configurationType: factoryType,
      module: config.module,
      configurationSlug: config.configurationSlug,
      segmentGUIDs,
    };
  }, [factoryType, config.module, config.configurationSlug, segmentGUIDs]);

  const { schemas, hasSchemas } = useSchemaByContext(schemaParams);

  // 3. Determinar estados finais
  const loading = segmentsLoading || (segmentValues && !segmentGUIDs);
  const error = segmentsError;

  // Extrair o schema específico da estrutura hierárquica
  const schema =
    schemas && schemas[factoryType] && config.configurationSlug
      ? schemas[factoryType][config.configurationSlug]
      : null;
  const data = hasSchemas && schema ? (schema as T) : null;

  return {
    data,
    loading: !!loading,
    error,
    hasData: !!data,
  };
}

/**
 * Convenience hooks para maior facilidade de uso
 */
export const useSchemaFactoryForm = (
  config: SchemaConfig,
  segmentValues?: UserSegmentValues | null
) => useSchemaFactory('form', config, segmentValues);

export const useSchemaFactoryMenu = (
  config: SchemaConfig,
  segmentValues?: UserSegmentValues | null
) => useSchemaFactory('menu', config, segmentValues);

export const useSchemaFactoryFeatureFlags = (
  config: SchemaConfig,
  segmentValues?: UserSegmentValues | null
) => useSchemaFactory('feature_flags', config, segmentValues);

// Função auxiliar para extrair schemas da resposta da API
function extractSchemasFromResponse(
  response: any,
  params: SchemaByContextParams | null,
): Record<string, Record<string, any>> | null {
  if (!params) return null;

  try {
    const allSchemas: Record<string, Record<string, any>> = {};

    // Percorre todos os tipos de configuração retornados pela API
    for (const [configType, configsBySlug] of Object.entries(response.configurations)) {
      const typedConfigsBySlug = configsBySlug as Record<string, { data?: any }>;
      
      // Se configurationSlug foi especificado, busca configuração específica por slug/chave
      if (params.configurationSlug) {
        const targetConfig = typedConfigsBySlug[params.configurationSlug];

        if (targetConfig?.data) {
          allSchemas[configType] = {
            [params.configurationSlug]: targetConfig.data,
          };
        }
      } else {
        // Se não foi especificado slug, pega todas as configurações do tipo
        const schemasForType: Record<string, any> = {};
        for (const [configSlug, configData] of Object.entries(typedConfigsBySlug)) {
          if (configData?.data) {
            schemasForType[configSlug] = configData.data;
          }
        }
        if (Object.keys(schemasForType).length > 0) {
          allSchemas[configType] = schemasForType;
        }
      }
    }

    if (Object.keys(allSchemas).length === 0) {
      if (params.configurationSlug) {
        console.warn(`Configuração com slug "${params.configurationSlug}" não encontrada`);
      } else {
        console.warn('Nenhuma configuração encontrada');
      }
      return null;
    }

    return allSchemas;
  } catch (error) {
    console.error('Erro ao extrair schemas da resposta da API:', error);
    return null;
  }
} 