import { SegmentGUIDs } from './context.types';

export interface GetSchemaByContextParams {
  configurationType: 'form' | 'menu' | 'dashboard';
  module: string;
  title: string;
  segmentGUIDs: SegmentGUIDs;
}

export interface ConfigurationByContextResponse {
  context: ContextInfo;
  configurations: Record<string, Record<string, ConfigurationData>>;
  mergeInfo?: MergeDebugInfo | null;
}

export interface ContextInfo {
  segments: string[];
  module: string;
  submodule?: string | null;
  generatedAt: string;
  configurationCount: number;
}

export interface ConfigurationData {
  id: string;
  title: string;
  description: string;
  isActive: boolean;

  type: ConfigurationTypeInfo;

  module: ModuleInfo;

  data: object | null;
  metadata: object | null;
  version: string;

  createdAt: string;
  updatedAt: string;

  mergeInfo?: ConfigurationMergeInfo | null;
}

export interface ConfigurationTypeInfo {
  id: string;
  name: string;
  slug: string;
  metadataSchema: string;
  dataSchema: string;
}

export interface ModuleInfo {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface ConfigurationMergeInfo {
  sourceConfigurationIds: string[];
  mergeStrategy: string;
  specificityScores: Record<string, number>;
}

export interface MergeDebugInfo {
  totalConfigurations: number;
  mergedConfigurations: number;
  processingTimeMs: number;
} 