// TODO: Import from @vntrx/spectra-render-api-integration when package linking is configured
// import type { SegmentGUIDs } from '@vntrx/spectra-render-api-integration';

// Temporary local type - will be imported from api-integration
export type SegmentGUIDs = string[];

// Interface para contexto de schema (ATUALIZADA para usar GUIDs)
export interface SchemaContext {
  configurationType: 'form' | 'menu' | 'dashboard';
  module: string;
  title: string;
  segmentGUIDs: SegmentGUIDs;
} 