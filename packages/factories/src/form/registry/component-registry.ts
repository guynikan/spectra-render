import React from 'react';
import { getFormFactoryConfig, getDebugConfig } from '@spectra-render/core';

// Import renderers for defaultTypeRenderers
import { FieldRenderer } from '../renderers/field-renderer';
import { ContainerRenderer } from '../renderers/container-renderer'; 
import { ContentRenderer } from '../renderers/content-renderer';
import { FormSectionTitle } from '../components/form/form-section-title';
import { FormSectionGroup } from '../components/form/form-section-group';
import { FormSectionGroupContainer } from '../components/form/form-section-group-container';
import { FormSectionContainer } from '../components/form/form-section-container';

export type ComponentType = 'field' | 'container' | 'content' | 'addon';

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

export const defaultTypeRenderers: Record<ComponentType, React.ComponentType<any>> = {
  field: FieldRenderer,
  container: ContainerRenderer,
  content: ContentRenderer,
  addon: ({ ComponentToRender, mergedProps }) => ComponentToRender(mergedProps),
};

export const defaultTypeProps: Record<ComponentType, Record<string, any>> = {
  field: { fullWidth: true },
  container: {},
  content: {},
  addon: {},
};

// TODO: Replace with actual components when implementing
const PlaceholderComponent = () => React.createElement('div', {}, 'Placeholder Component');

export const defaultComponentRegistry: Record<string, ComponentConfig> = {
  // FormSectionTitle: createComponentConfig({
  //   component: FormSectionTitle,
  //   type: 'content',
  //   displayName: 'FormSectionTitle',
  // }),
  // FormSectionGroup: createComponentConfig({
  //   component: FormSectionGroup,
  //   type: 'container',
  //   displayName: 'FormSectionGroup',
  // }),
  // FormSectionGroupContainer: createComponentConfig({
  //   component: FormSectionGroupContainer,
  //   type: 'container',
  //   displayName: 'FormSectionGroupContainer',
  // }),
  // FormSectionContainer: createComponentConfig({
  //   component: FormSectionContainer,
  //   type: 'container',
  //   displayName: 'FormSectionContainer',
  // }),
  // Tooltip: createComponentConfig({
  //   component: PlaceholderComponent,
  //   type: 'addon',
  //   displayName: 'Tooltip',
  // }),
  // InputText: createComponentConfig({
  //   component: PlaceholderComponent,
  //   type: 'field',
  //   displayName: 'InputText',
  // }),
  // InputSelect: createComponentConfig({
  //   component: PlaceholderComponent,
  //   type: 'field',
  //   displayName: 'InputSelect',
  // }),
  // InputCheckbox: createComponentConfig({
  //   component: PlaceholderComponent,
  //   type: 'field',
  //   displayName: 'InputCheckbox',
  // }),
  // DatePicker: createComponentConfig({
  //   component: PlaceholderComponent,
  //   type: 'field',
  //   displayName: 'DatePicker',
  // }),
  // InputCpf: createComponentConfig({
  //   component: PlaceholderComponent,
  //   type: 'field',
  //   displayName: 'InputCpf',
  // }),
  // InputPhone: createComponentConfig({
  //   component: PlaceholderComponent,
  //   type: 'field',
  //   displayName: 'InputPhone',
  // }),
  // InputAutocomplete: createComponentConfig({
  //   component: PlaceholderComponent,
  //   type: 'field',
  //   displayName: 'InputAutocomplete',
  // }),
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
export const getComponentRegistry = (): Record<string, ComponentConfig> => {
  const factoryConfig = getFormFactoryConfig();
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