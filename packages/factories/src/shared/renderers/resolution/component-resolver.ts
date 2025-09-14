import React from 'react';
import type { RenderSpec } from '../../registry/component-registry';

/**
 * Component Resolution Module
 * 
 * Responsible for resolving component configurations from schema and registries
 * Handles custom components, registry fallbacks, and error cases
 */

/**
 * Resolve component configuration from schema and registries
 * Handles custom component resolution, registry fallbacks, and error logging
 */
export function resolveComponent(
  schema: any,
  componentKey: string,
  components: Record<string, RenderSpec>,
  registry: Record<string, RenderSpec>
): { renderSpec: RenderSpec; componentToRender: React.ComponentType<any> } | null {
  
  const { 'x-component': componentName } = schema;
  const isCustom = schema['x-custom'];

  // Component Resolution Logic
  let renderSpec: RenderSpec;
  if (isCustom && components[componentKey]) {
    renderSpec = components[componentKey];
  } else {
    renderSpec = components[componentName] ?? registry[componentName];
  }

  // Component Error Handling + UnknownComponent Logic
  if (!renderSpec) {
    const displayName = isCustom && components[componentKey] ? componentKey : componentName;
    console.error(`Unknown Component: "${displayName}" is not registered in the component registry.`);
    return null; // Indica falha - será tratado pela função unificada
  }

  // Component Extraction
  const componentToRender = renderSpec.render || renderSpec.component;

  return { renderSpec, componentToRender };
}
