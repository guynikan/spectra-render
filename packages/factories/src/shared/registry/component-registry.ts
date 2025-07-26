import React from 'react';
// @ts-ignore - temporary until core is built
import { getFormFactoryConfig, getMenuFactoryConfig, getDebugConfig } from '@vntrx/spectra-render-core';

// Import renderers for defaultTypeRenderers
import { FieldRenderer } from '../../form/renderers/field-renderer';
import { ContainerRenderer } from '../../form/renderers/container-renderer'; 
import { ContentRenderer } from '../../form/renderers/content-renderer';
import { ItemRenderer } from '../../menu/renderers/item-renderer';

// Import default components
import { FormField } from '../../form/components/form/form-field';

// Use direct imports with proper error handling
function getFormConfig() {
  try {
    const config = getFormFactoryConfig();
    return config;
  } catch (error) {
    console.warn('Could not load form factory config:', error);
    return null;
  }
}

function getMenuConfig() {
  try {
    const config = getMenuFactoryConfig();
    return config;
  } catch (error) {
    console.warn('Could not load menu factory config:', error);
    return null;
  }
}

export type ComponentType = 'field' | 'field-wrapper' | 'container' | 'content' | 'addon' | 'menu-item';

export type ComponentConfig = {
  render: (props: any) => JSX.Element;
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
    ...rest,
    renderer: config.renderer || (config.type ? defaultTypeRenderers[config.type] : undefined),
    defaultProps:
      config.defaultProps || defaultTypeProps[config.type as keyof typeof defaultTypeProps],
  };
}

const FieldWrapperRenderer: React.ComponentType<{ children?: React.ReactNode }> = ({ children }) => React.createElement(React.Fragment, null, children);

export const defaultTypeRenderers: Record<ComponentType, React.ComponentType<any>> = {
  field: FieldRenderer,
  'field-wrapper': FieldWrapperRenderer,
  container: ContainerRenderer,
  content: ContentRenderer,
  addon: ({ ComponentToRender, mergedProps }) => ComponentToRender(mergedProps),
  'menu-item': ItemRenderer,
};

export const defaultTypeProps: Record<ComponentType, Record<string, any>> = {
  field: { fullWidth: true },
  'field-wrapper': {},
  container: {},
  content: {},
  addon: {},
  'menu-item': {},
};

export const defaultComponentRegistry: Record<string, ComponentConfig> = {
  FormField: createComponentConfig({
    component: FormField,
    type: 'field-wrapper',
    displayName: 'FormField',
  }),
};

const registryOverrides = new Map<string, Partial<ComponentConfig>>();

export const registerComponent = (name: string, config: Partial<ComponentConfig>) => {
  registryOverrides.set(name, {
    ...registryOverrides.get(name),
    ...config,
  });
};

/**
 * Get component registry with global configuration merging
 * 
 * Priority order:
 * 1. defaultComponentRegistry (built-in spectra)
 * 2. globalConfig.components (client configuration via SpectraConfig)
 * 3. registryOverrides (overrides via registerComponent)
 */
export const getComponentRegistry = (factoryType: 'form' | 'menu' = 'form'): Record<string, ComponentConfig> => {
  const factoryConfig = factoryType === 'menu' ? getMenuConfig() : getFormConfig();
  const debugConfig = getDebugConfig();
  
  // Start with built-in components
  const merged: Record<string, ComponentConfig> = { ...defaultComponentRegistry };
  
  // Allow full injection of new components via SpectraConfig
  if (factoryConfig?.components) {
    Object.keys(factoryConfig.components).forEach(componentName => {
      const component = factoryConfig.components![componentName];
      if (component) {
        merged[componentName] = component;
      }
    });
  }

  // Apply local overrides 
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
 * Includes fallback logic and debug
 */
export const getComponentConfig = (
  componentName: string,
  localComponents?: Record<string, ComponentConfig>
): ComponentConfig | null => {
  const debugConfig = getDebugConfig();
  
  // 4. Local components have maximum priority
  if (localComponents?.[componentName]) {
    if (debugConfig.logComponentResolution) {
      console.log(`Component resolved from local: ${componentName}`);
    }
    return localComponents[componentName];
  }

  const globalRegistry = getComponentRegistry();
  
  if (globalRegistry[componentName]) {
    if (debugConfig.logComponentResolution) {
      console.log(`Component resolved from registry: ${componentName}`);
    }
    return globalRegistry[componentName];
  }

  if (debugConfig.logComponentResolution) {
    console.warn(`Component not found: ${componentName}`);
  }
  
  return null;
}; 