/**
 * @vntrx/spectra-render-factories
 * 
 * Main exports for Spectra Render Factory system
 */

// =============================================================================
// PROVIDER SYSTEM (Single Source of Truth)
// =============================================================================
export { SpectraProvider } from './provider/spectra-provider';
export { 
  useSpectra,           // Main hook for context (global + local merged)
  useSpectraContext,    // Low-level context access
} from './provider/hooks';
export type { SpectraProviderProps } from './provider/spectra-provider';
export type { 
  SpectraContextType,
  DebugConfig
} from './provider/spectra-context';
export type { ComponentType } from './shared/registry/renderer-registry';

// =============================================================================
// FORM FACTORY SYSTEM
// =============================================================================
export { FormFactory } from './form/factories/form-factory';
export type { FormFactoryProps } from './form/factories/form-factory';
export type { FormSchema } from './form/schemas/form-schema.types';
export type {
  SchemaContext,
  SegmentGUIDs
} from './form/types/context.types';

// Form renderers
export { FormSetup } from './form/renderers/form-setup';

// Form middlewares (commonly used)
export {
  withRules,
  withOptions,
  withCpfValidation,
  withPhoneValidation,
  withDateRulesToProps,
  applyMiddlewares,
  registerMiddleware
} from './form/middlewares';
export type { MiddlewareFn } from './form/middlewares';

// Form reactions
export { useReactions } from './form/reactions/use-reactions';

// =============================================================================
// MENU FACTORY SYSTEM
// =============================================================================
export { MenuFactory } from './menu/factories/menu-factory';
export type { MenuSchema } from './menu/schemas/menu-schema.types';
export { ItemRenderer } from './menu/renderers/item-renderer';
export { MenuSetup } from './menu/renderers/menu-setup';

// =============================================================================
// DEBUG SYSTEM
// =============================================================================
export { 
  DebugProvider, 
  useDebug, 
  DebugButton, 
  DebugPanel 
} from './debug';

// =============================================================================
// SHARED UTILITIES
// =============================================================================
export { RendererOrchestrator } from './shared/renderers/renderer-orchestrator';
export type { FactorySetupResult, RendererProps } from './shared/renderers/renderer-orchestrator';
export { 
  getComponentRegistry,
  createRenderSpec
} from './shared/registry/component-registry';
export type { RenderSpec } from './shared/registry/component-registry';

// Renderer registry functions
export {
  getRendererRegistry,
  getRendererForType,
  registerRenderer,
  getRendererByType,
  defaultTypeRenderers
} from './shared/registry/renderer-registry';

// =============================================================================
// ADVANCED EXPORTS
// =============================================================================
export {
  createMiddleware,
  getMiddlewareRegistry,
  defaultMiddlewareRegistry
} from './form/middlewares';

export {
  buildInitialValuesFromSchema
} from './shared/utils';