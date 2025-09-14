import React from 'react';

// Import renderers for defaultTypeRenderers
import { FieldRenderer } from '../../form/renderers/field-renderer';
import { FormContainerRenderer } from '../../form/renderers/form-container-renderer'; 
import { ContentRenderer } from '../../form/renderers/content-renderer';
import { ItemRenderer } from '../../menu/renderers/item-renderer';
import { MenuContainerRenderer } from '../../menu/renderers/menu-container-renderer';

export type ComponentType = 'field' | 'field-wrapper' | 'container' | 'form-container' | 'content' | 'addon' | 'menu-item' | 'menu-container';

interface BaseRendererProps {
  children?: React.ReactNode;
}

interface AddonRendererProps {
  ComponentToRender: React.ComponentType<any>;
  [key: string]: any;
}

// Default renderers
export const defaultTypeRenderers: Record<ComponentType, React.ComponentType<any>> = {
  field: FieldRenderer,
  'field-wrapper': ({ children }: BaseRendererProps) => React.createElement(React.Fragment, null, children),
  'container': FormContainerRenderer,
  'form-container': FormContainerRenderer,
  content: ContentRenderer,
  addon: ({ ComponentToRender, ...props }: AddonRendererProps) => React.createElement(ComponentToRender, props),
  'menu-item': ItemRenderer,
  'menu-container': MenuContainerRenderer,
};

const rendererRegistryOverrides = new Map<ComponentType, React.ComponentType<any>>();

/**
 * Register a renderer override globally
 */
export const registerRenderer = (type: ComponentType, renderer: React.ComponentType<any>) => {
  rendererRegistryOverrides.set(type, renderer);
};

/**
 * Get renderer by type with registry overrides
 */
export const getRendererByType = (type: ComponentType): React.ComponentType<any> | undefined => {
  return rendererRegistryOverrides.get(type) || defaultTypeRenderers[type];
};

/**
 * Get unified renderer registry with hierarchical merging
 * 
 * Priority order: local > global > registry overrides > default
 */
export const getRendererRegistry = (
  globalRenderers?: Partial<Record<ComponentType, React.ComponentType<any>>>,
  localRenderers?: Partial<Record<ComponentType, React.ComponentType<any>>>
): Record<ComponentType, React.ComponentType<any>> => {
  // Start with built-in renderers
  let merged = { ...defaultTypeRenderers };
  
  // Apply registry overrides (global registrations)
  rendererRegistryOverrides.forEach((renderer, type) => {
    merged[type] = renderer;
  });
  
  // Apply global renderers (from SpectraProvider)
  if (globalRenderers) {
    Object.keys(globalRenderers).forEach(type => {
      const renderer = globalRenderers[type as ComponentType];
      if (renderer) {
        merged[type as ComponentType] = renderer;
      }
    });
  }
  
  // Apply local renderers (maximum priority)
  if (localRenderers) {
    Object.keys(localRenderers).forEach(type => {
      const renderer = localRenderers[type as ComponentType];
      if (renderer) {
        merged[type as ComponentType] = renderer;
      }
    });
  }
  
  return merged;
};

/**
 * Get effective renderer for a component type
 * Includes debug logging
 */
export const getRendererForType = (
  type: ComponentType,
  globalRenderers?: Partial<Record<ComponentType, React.ComponentType<any>>>,
  localRenderers?: Partial<Record<ComponentType, React.ComponentType<any>>>,
  debugEnabled?: boolean
): React.ComponentType<any> => {
  // Local renderers have maximum priority
  if (localRenderers?.[type]) {
    if (debugEnabled) {
      console.log(`Renderer resolved from local: ${type}`);
    }
    return localRenderers[type]!;
  }

  // Global renderers second priority
  if (globalRenderers?.[type]) {
    if (debugEnabled) {
      console.log(`Renderer resolved from global: ${type}`);
    }
    return globalRenderers[type]!;
  }

  // Registry overrides third priority
  if (rendererRegistryOverrides.has(type)) {
    if (debugEnabled) {
      console.log(`Renderer resolved from registry override: ${type}`);
    }
    return rendererRegistryOverrides.get(type)!;
  }

  // Default renderer last
  if (debugEnabled) {
    console.log(`Renderer resolved from default: ${type}`);
  }
  return defaultTypeRenderers[type];
}; 