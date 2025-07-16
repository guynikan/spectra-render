import { 
  SegmentsAvailableResponse, 
  SchemaByContextResponse, 
  SchemaByContextParams 
} from '../types';
/**
 * Constrói os endpoints da API
 */
function getApiEndpoints(baseUrl: string) {
  const cleanBaseUrl = baseUrl.replace(/\/$/, '');
  return {
    segmentsAvailable: `${cleanBaseUrl}/configuration/segments/available`,
    schemaByContext: `${cleanBaseUrl}/configuration/by-context`,
  };
}

/**
 * Serviço genérico para buscar segments disponíveis
 */
export async function fetchSegmentsAvailable(baseUrl: string): Promise<SegmentsAvailableResponse> {
  const endpoints = getApiEndpoints(baseUrl);
  
  const response = await fetch(endpoints.segmentsAvailable, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Erro ao buscar segments disponíveis: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * Serviço genérico para buscar schema por contexto
 */
export async function fetchSchemaByContext(
  baseUrl: string,
  params: SchemaByContextParams
): Promise<SchemaByContextResponse> {
  const endpoints = getApiEndpoints(baseUrl);
  
  const searchParams = new URLSearchParams();
  searchParams.append('moduleName', params.module);
  
  if (params.configurationType) {
    searchParams.append('configurationTypeSlug', params.configurationType);
  }

  params.segmentGUIDs.forEach((guid) => {
    searchParams.append('segments', guid);
  });

  const url = `${endpoints.schemaByContext}?${searchParams.toString()}`;
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Erro ao buscar schema por contexto: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * Utilitário para tratamento de erros de API
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
    public response?: Response
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Wrapper para chamadas de API com tratamento de erro consistente
 */
export async function apiCall<T>(
  apiCall: () => Promise<T>,
  errorMessage: string
): Promise<T> {
  try {
    return await apiCall();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    
    // Converte outros erros para ApiError
    const message = error instanceof Error ? error.message : 'Erro desconhecido';
    throw new ApiError(`${errorMessage}: ${message}`);
  }
} 