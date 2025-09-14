import React from 'react';
import { getRendererForType, ComponentType } from '../../registry/renderer-registry';
import type { RenderSpec } from '../../registry/component-registry';

/**
 * Renderer Resolution Module
 * 
 * Responsible for resolving renderer components from render specifications
 * Handles type-based renderer resolution and error cases
 */

/**
 * Resolve renderer from component configuration
 * Handles type-based renderer resolution and error logging
 */
export function resolveRenderer(
  renderSpec: RenderSpec,
  componentName: string,
  localRenderers?: Partial<Record<string, React.ComponentType<any>>>,
  debugEnabled?: boolean
): React.ComponentType<any> | null {

  // Renderer Resolution Logic
  const RendererComponent = renderSpec.renderer || (renderSpec.type 
    ? getRendererForType(renderSpec.type as ComponentType, undefined, localRenderers, debugEnabled)
    : null
  );

  // Renderer Error Handling
  if (!RendererComponent) {
    console.error(`No renderer found for component ${componentName}`);
    return null;
  }

  return RendererComponent;
}
