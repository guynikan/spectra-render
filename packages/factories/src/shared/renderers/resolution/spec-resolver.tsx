import React from 'react';
import { getComponentRegistry, type RenderSpec } from '../../registry/component-registry';
import { UnknownComponent } from '../../../form/components/unknown-component';
import { resolveComponent } from './component-resolver';
import { resolveRenderer } from './renderer-resolver';

export type ResolutionSuccess = {
  renderSpec: RenderSpec;
  componentToRender: React.ComponentType<any>;
  rendererComponent: React.ComponentType<any>;
};

/**
 * Unified spec resolution: handles component + renderer resolution with centralized error handling
 * Uses specialized resolver functions while maintaining separation of concerns
 * Returns either successful resolution OR UnknownComponent directly
 */
export function resolveSpec(
  schema: any,
  componentKey: string, 
  components: Record<string, RenderSpec>,
  localRenderers?: Partial<Record<string, React.ComponentType<any>>>,
  debugEnabled?: boolean
): ResolutionSuccess | React.ReactElement {

  // Get unified registry (self-contained)
  const registry = getComponentRegistry(undefined, components);

  // Step 1: Resolve Component (using specialized resolver)
  const componentResult = resolveComponent(schema, componentKey, components, registry);
  if (!componentResult) {
    // Return UnknownComponent directly - no need for external null checks
    return <UnknownComponent componentName={schema['x-component']} />;
  }

  // Step 2: Resolve Renderer (using specialized resolver)
  const rendererComponent = resolveRenderer(
    componentResult.renderSpec, 
    schema['x-component'], 
    localRenderers, 
    debugEnabled
  );
  
  if (!rendererComponent) {
    // Return UnknownComponent directly - no need for external null checks
    return <UnknownComponent componentName={schema['x-component']} />;
  }

  // Success: return all resolved pieces
  return {
    renderSpec: componentResult.renderSpec,
    componentToRender: componentResult.componentToRender,
    rendererComponent
  };
}
