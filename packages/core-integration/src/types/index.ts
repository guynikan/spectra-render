/**
 * Central types for segmentation and configuration system
 */

// Segmentation types
export interface SegmentValue {
  id: string;
  name: string;
  slug: string;
  value: string;
  description?: string;
  isActive?: boolean;
  segmentType?: {
    id: string;
    name: string;
    description?: string;
  };
  [key: string]: any;
}

/**
 * Response from segments API - flexible for any segment types
 */
export interface SegmentsAvailableResponse {
  segments: SegmentValue[];
  /** Optional grouping by segment type */
  groupedByType?: Record<string, SegmentValue[]>;
}

/**
 * Generic user segment values - flexible for any application
 * Example: { tenant: 'company-a', role: 'admin', plan: 'premium' }
 */
export interface UserSegmentValues {
  [segmentType: string]: string | undefined;
}

/**
 * Array of segment GUIDs
 */
export type SegmentGUIDs = string[];

/**
 * Result from useSegmentGUIDs hook
 */
export interface UseSegmentGUIDsResult {
  segmentGUIDs: SegmentGUIDs | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

// Configuration types
export interface SpectraConfig {
  /** Base URL of the API (ex: https://api.exemplo.com) */
  baseUrl: string;
  /** Default tenant to use when not specified */
  defaultTenant?: string;
  /** Application environment */
  environment?: 'development' | 'staging' | 'production';
  /** Cache settings */
  cache?: {
    /** Cache time in milliseconds (default: 5min) */
    staleTime?: number;
    /** Number of retries in case of error (default: 2) */
    retry?: number;
    /** Delay between retries in milliseconds (default: 1000) */
    retryDelay?: number;
  };
  /** Habilitar debug mode */
  debug?: boolean;
}

// Types for factory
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

// Types for hooks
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