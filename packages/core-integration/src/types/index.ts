/**
 * Tipos centrais para o sistema de segmentação e configuração
 */

// Tipos de segmentação
export interface SegmentValue {
  id: string;
  value: string;
  description: string;
  isActive: boolean;
  segmentType: {
    id: string;
    name: string;
    description: string;
  };
}

export interface SegmentsAvailableResponse {
  tenant?: SegmentValue[];
  role?: SegmentValue[];
  status?: SegmentValue[];
  plan?: SegmentValue[];
  locale?: SegmentValue[];
  [key: string]: SegmentValue[] | undefined;
}

export interface UserSegmentValues {
  tenant?: string;
  role?: string;
  status?: string;
  plan?: string;
  locale?: string;
  [key: string]: string | undefined;
}

export type SegmentGUIDs = string[];

// Tipos de configuração
export interface SpectraConfig {
  /** Base URL da API (ex: https://api.exemplo.com) */
  baseUrl: string;
  /** Tenant padrão para usar quando não especificado */
  defaultTenant?: string;
  /** Ambiente da aplicação */
  environment?: 'development' | 'staging' | 'production';
  /** Configurações de cache */
  cache?: {
    /** Tempo de cache em millisegundos (default: 5min) */
    staleTime?: number;
    /** Número de tentativas em caso de erro (default: 2) */
    retry?: number;
    /** Delay entre tentativas em millisegundos (default: 1000) */
    retryDelay?: number;
  };
  /** Habilitar debug mode */
  debug?: boolean;
}

// Tipos para factory
export type FactoryType = 'form' | 'menu' | 'dashboard' | 'feature_flags';

export interface SchemaConfig {
  module: string;
  configurationSlug: string;
}

export interface SchemaByContextParams {
  configurationType?: FactoryType;
  module: string;
  configurationSlug?: string;
  segmentGUIDs: SegmentGUIDs;
}

export interface ConfigurationData {
  data: any;
  metadata?: {
    version?: string;
    lastModified?: string;
    [key: string]: any;
  };
}

export interface SchemaByContextResponse {
  configurations: Record<string, Record<string, ConfigurationData>>;
  metadata?: {
    requestId?: string;
    timestamp?: string;
    [key: string]: any;
  };
}

// Tipos para hooks
export interface UseAvailableSegmentsReturn {
  segmentGUIDs: SegmentGUIDs | null;
  loading: boolean;
  error: string | null;
}

export interface UseSchemaByContextReturn {
  schemas: Record<string, Record<string, any>> | null;
  hasSchemas: boolean;
}

export interface UseSchemaFactoryReturn<T = any> {
  data: T | null;
  loading: boolean;
  error: string | null;
  hasData: boolean;
} 