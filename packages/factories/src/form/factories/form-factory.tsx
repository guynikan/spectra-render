'use client';

import { FormProvider } from 'react-hook-form';
import { FormFactoryContext } from '../contexts/form-factory-context';
import { DebugProvider } from '../../debug/debug-context';
import { DebugPanel } from '../../debug/debug-panel';
import { DebugButton } from '../../debug/debug-button';
import { ComponentRenderer } from '../renderers/component-renderer';
import type { ComponentConfig } from '../registry/component-registry';
import type { FormSchema } from '../schemas/form-schema.types';

export interface FormFactoryProps {
  schema: FormSchema;
  components?: Record<string, ComponentConfig>;
  externalContext?: Record<string, any>;
  formContext: any;
}

function getOrderedProperties(properties: FormSchema['properties']) {
  return Object.entries(properties).sort(([, a], [, b]) => {
    const orderA = a?.['x-ui']?.order ?? 0;
    const orderB = b?.['x-ui']?.order ?? 0;
    return orderA - orderB;
  });
}

export function FormFactory({ 
  schema, 
  components = {}, 
  externalContext = {}, 
  formContext 
}: FormFactoryProps) {

  return (
    <DebugProvider>
      <FormProvider {...formContext}>
        <FormFactoryContext.Provider value={{ schema, components, externalContext }}>
          {getOrderedProperties(schema.properties).map(([key, section]) => (
            <ComponentRenderer key={key} componentKey={key} schema={section} />
          ))}
          <DebugPanel />
          <DebugButton />
        </FormFactoryContext.Provider>
      </FormProvider>
    </DebugProvider>
  );
} 