import React from 'react';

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
  component: React.ComponentType<any>;
  type?: ComponentType;
  displayName?: string;
  defaultProps?: Record<string, any>;
  renderer?: React.ComponentType<any>;
};

export function createComponentConfig(
  config: Omit<ComponentConfig, 'renderer'> & { renderer?: React.ComponentType<any> },
): ComponentConfig {
  return {
    ...config,
    renderer: config.renderer || (config.type ? defaultTypeRenderers[config.type] : undefined),
    defaultProps:
      config.defaultProps || defaultTypeProps[config.type as keyof typeof defaultTypeProps],
  };
}

export const defaultTypeRenderers: Record<ComponentType, React.ComponentType<any>> = {
  field: FieldRenderer,
  container: ContainerRenderer,
  content: ContentRenderer,
  addon: ({ ComponentToRender, mergedProps }) => React.createElement(ComponentToRender, mergedProps),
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
  FormSectionTitle: createComponentConfig({
    component: FormSectionTitle,
    type: 'content',
    displayName: 'FormSectionTitle',
  }),
  FormSectionGroup: createComponentConfig({
    component: FormSectionGroup,
    type: 'container',
    displayName: 'FormSectionGroup',
  }),
  FormSectionGroupContainer: createComponentConfig({
    component: FormSectionGroupContainer,
    type: 'container',
    displayName: 'FormSectionGroupContainer',
  }),
  FormSectionContainer: createComponentConfig({
    component: FormSectionContainer,
    type: 'container',
    displayName: 'FormSectionContainer',
  }),
  Tooltip: createComponentConfig({
    component: PlaceholderComponent,
    type: 'addon',
    displayName: 'Tooltip',
  }),
  // InputText: createComponentConfig({
  //   component: PlaceholderComponent,
  //   type: 'field',
  //   displayName: 'InputText',
  // }),
  InputSelect: createComponentConfig({
    component: PlaceholderComponent,
    type: 'field',
    displayName: 'InputSelect',
  }),
  InputCheckbox: createComponentConfig({
    component: PlaceholderComponent,
    type: 'field',
    displayName: 'InputCheckbox',
  }),
  DatePicker: createComponentConfig({
    component: PlaceholderComponent,
    type: 'field',
    displayName: 'DatePicker',
  }),
  InputCpf: createComponentConfig({
    component: PlaceholderComponent,
    type: 'field',
    displayName: 'InputCpf',
  }),
  InputPhone: createComponentConfig({
    component: PlaceholderComponent,
    type: 'field',
    displayName: 'InputPhone',
  }),
  InputAutocomplete: createComponentConfig({
    component: PlaceholderComponent,
    type: 'field',
    displayName: 'InputAutocomplete',
  }),
};

const registryOverrides = new Map<string, Partial<ComponentConfig>>();

export const registerComponent = (name: string, config: Partial<ComponentConfig>) => {
  registryOverrides.set(name, {
    ...registryOverrides.get(name),
    ...config,
  });
};

export const getComponentRegistry = (): Record<string, ComponentConfig> => {
  const merged = { ...defaultComponentRegistry };

  for (const [name, override] of Array.from(registryOverrides.entries())) {
    merged[name] = {
      ...merged[name],
      ...override,
    };
  }

  return merged;
}; 