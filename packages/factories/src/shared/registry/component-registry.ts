import React from 'react';

// Import default components
import { FormField } from '../../form/components/form/form-field';
import { ComponentType } from './renderer-registry';

export type ComponentConfig = {
  render: (props: any) => JSX.Element;
  component: React.ComponentType<any>;
  type?: ComponentType;
  displayName?: string;
  defaultProps?: Record<string, any>;
  renderer?: React.ComponentType<any>;
};

export function createComponentConfig(
  config: { component: React.ComponentType<any>; type?: ComponentType; displayName?: string; defaultProps?: Record<string, any>; renderer?: React.ComponentType<any> },
): ComponentConfig {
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

export const defaultComponentRegistry: Record<string, ComponentConfig> = {
  FormField: {
    render: (props: any) => React.createElement(FormField, props),
    component: FormField,
    type: 'container',
    displayName: 'FormField',
    defaultProps: {},
  },
};

const registryOverrides = new Map<string, Partial<ComponentConfig>>();

export const registerComponent = (name: string, config: Partial<ComponentConfig>) => {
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
  globalComponents?: Record<string, ComponentConfig>,
  localComponents?: Record<string, ComponentConfig>
): Record<string, ComponentConfig> => {
  // Start with built-in components
  const merged: Record<string, ComponentConfig> = { ...defaultComponentRegistry };
  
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
export const getComponentConfig = (
  componentName: string,
  globalComponents?: Record<string, ComponentConfig>,
  localComponents?: Record<string, ComponentConfig>,
  debugEnabled?: boolean
): ComponentConfig | null => {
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