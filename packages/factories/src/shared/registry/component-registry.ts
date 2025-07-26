import React from 'react';

// Import renderers for defaultTypeRenderers
import { FieldRenderer } from '../../form/renderers/field-renderer';
import { ContainerRenderer } from '../../form/renderers/container-renderer'; 
import { ContentRenderer } from '../../form/renderers/content-renderer';
import { ItemRenderer } from '../../menu/renderers/item-renderer';

// Import default components
import { FormField } from '../../form/components/form/form-field';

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

/**
 * Get unified renderer registry with hierarchical merging
 * 
 * Priority order: local > global > default
 */
export const getRendererRegistry = (
  globalRenderers?: Record<ComponentType, React.ComponentType<any>>,
  localRenderers?: Record<ComponentType, React.ComponentType<any>>
): Record<ComponentType, React.ComponentType<any>> => {
  // Start with built-in renderers
  const merged = { ...defaultTypeRenderers };
  
  // Apply global renderers (from SpectraProvider)
  if (globalRenderers) {
    Object.keys(globalRenderers).forEach(type => {
      merged[type as ComponentType] = globalRenderers[type as ComponentType];
    });
  }
  
  // Apply local renderers (maximum priority)
  if (localRenderers) {
    Object.keys(localRenderers).forEach(type => {
      merged[type as ComponentType] = localRenderers[type as ComponentType];
    });
  }
  
  return merged;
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