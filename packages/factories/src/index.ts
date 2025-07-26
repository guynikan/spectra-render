/**
 * @vntrx/spectra-render-factories
 * 
 * Main exports for Spectra Render Factory system
 */

// =============================================================================
// PROVIDER SYSTEM (Main Context & Hooks - Single Source of Truth)
// =============================================================================
export { SpectraProvider } from './provider/spectra-provider';
export { 
  useFormFactory, 
  useMenuFactory, 
  useSpectraContext, 
  useSchema 
} from './provider/hooks';
export type { SpectraProviderProps } from './provider/spectra-provider';
export type { 
  SpectraContextType,
  ComponentType,
  DebugConfig
} from './provider/spectra-context';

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
export { FormComponentRenderer } from './form/renderers/form-component-renderer';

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

// =============================================================================
// MENU FACTORY SYSTEM
// =============================================================================
export { MenuFactoryV2 as MenuFactory } from './menu/factories/menu-factory-v2';
export type { MenuSchema } from './menu/schemas/menu-schema.types';
export { ItemRenderer } from './menu/renderers/item-renderer';
export { MenuComponentRenderer } from './menu/renderers/menu-component-renderer';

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
export { createComponentRenderer } from './shared/renderers/create-component-renderer';
export { 
  getComponentRegistry,
  createComponentConfig 
} from './shared/registry/component-registry';
export type { ComponentConfig } from './shared/registry/component-registry';

// =============================================================================
// INTERNAL/ADVANCED EXPORTS (for advanced usage)
// =============================================================================
export { 
  FormFactoryContext, 
  useFormFactoryContext 
} from './form/contexts';

// Advanced form features
export {
  createMiddleware,
  getMiddlewareRegistry,
  defaultMiddlewareRegistry
} from './form/middlewares';

export {
  buildInitialValuesFromSchema
} from './shared/utils';