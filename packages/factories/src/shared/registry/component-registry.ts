import React from 'react';

// Import default components
import { FormField } from '../../form/components/form/form-field';
import { ComponentType } from './renderer-registry';

export type RenderSpec = {
  render: (props: any) => JSX.Element;
  component: React.ComponentType<any>;
  type?: ComponentType;
  displayName?: string;
  defaultProps?: Record<string, any>;
  renderer?: React.ComponentType<any>;
};

export function createRenderSpec(
  config: { component: React.ComponentType<any>; type?: ComponentType; displayName?: string; defaultProps?: Record<string, any>; renderer?: React.ComponentType<any> },
): RenderSpec {
  const { component, ...rest } = config;
  return {
    render: (props: any) => React.createElement(component, props),
    component: component,
    ...rest,
    renderer: config.renderer,
    defaultProps:
      config.defaultProps || defaultTypeProps[config.type as keyof typeof defaultTypeProps],
  };
}

export const defaultTypeProps: Record<ComponentType, Record<string, any>> = {
  field: { fullWidth: true },
  'field-wrapper': {},
  'container': {},
  'form-container': {},
  content: {},
  addon: {},
  'menu-item': {},
  'menu-container': {},
};

export const defaultComponentRegistry: Record<string, RenderSpec> = {
  FormField: {
    render: (props: any) => React.createElement(FormField, props),
    component: FormField,
    type: 'container',
    displayName: 'FormField',
    defaultProps: {},
  },
};

const registryOverrides = new Map<string, Partial<RenderSpec>>();

export const registerComponent = (name: string, config: Partial<RenderSpec>) => {
  registryOverrides.set(name, {
    ...registryOverrides.get(name),
    ...config,
  });
};

/**
 * Get unified component registry
 * 
 * Priority order: local > global > default
 * Components come from SpectraProvider context, not factory-specific configs
 */
export const getComponentRegistry = (
  globalComponents?: Record<string, RenderSpec>,
  localComponents?: Record<string, RenderSpec>
): Record<string, RenderSpec> => {
  // Start with built-in components
  const merged: Record<string, RenderSpec> = { ...defaultComponentRegistry };
  
  // Apply global components (from SpectraProvider)
  if (globalComponents) {
    Object.keys(globalComponents).forEach(componentName => {
      const component = globalComponents[componentName];
      if (component) {
        merged[componentName] = component;
      }
    });
  }

  // Apply local components (maximum priority)
  if (localComponents) {
    Object.keys(localComponents).forEach(componentName => {
      const component = localComponents[componentName];
      if (component) {
        merged[componentName] = component;
      }
    });
  }

  // Apply registry overrides
  for (const [name, override] of Array.from(registryOverrides.entries())) {
    merged[name] = {
      ...merged[name],
      ...override,
    };
  }

  return merged;
};

/**
 * Get effective component configuration
 * Includes fallback logic
 */
export const getRenderSpec = (
  componentName: string,
  globalComponents?: Record<string, RenderSpec>,
  localComponents?: Record<string, RenderSpec>,
  debugEnabled?: boolean
): RenderSpec | null => {
  // Local components have maximum priority
  if (localComponents?.[componentName]) {
    if (debugEnabled) {
      console.log(`Component resolved from local: ${componentName}`);
    }
    return localComponents[componentName];
  }

  const globalRegistry = getComponentRegistry(globalComponents, localComponents);
  
  if (globalRegistry[componentName]) {
    if (debugEnabled) {
      console.log(`Component resolved from registry: ${componentName}`);
    }
    return globalRegistry[componentName];
  }

  if (debugEnabled) {
    console.warn(`Component not found: ${componentName}`);
  }
  
  return null;
}; 