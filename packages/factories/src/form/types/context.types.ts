// TODO: Import from @spectra-render/core-integration when package linking is configured
// import type { SegmentGUIDs } from '@spectra-render/core-integration';

// Temporary local type - will be imported from core-integration
export type SegmentGUIDs = string[];

// Interface para contexto de schema (ATUALIZADA para usar GUIDs)
export interface SchemaContext {
  configurationType: 'form' | 'menu' | 'dashboard';
  module: string;
  title: string;
  segmentGUIDs: SegmentGUIDs;
} 