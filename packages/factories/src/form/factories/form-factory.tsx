'use client';

import { FormProvider } from 'react-hook-form';
import { DebugProvider } from '../../debug/debug-context';
import { DebugPanel } from '../../debug/debug-panel';
import { DebugButton } from '../../debug/debug-button';
import { FormComponentRenderer } from '../renderers/form-component-renderer';
import { SpectraProvider } from '../../provider/spectra-provider';
import type { ComponentConfig } from '../../shared/registry/component-registry';
import type { FormSchema } from '../schemas/form-schema.types';
import { buildInitialValuesFromSchema } from '../../shared/utils/build-initial-values';
import { useEffect } from 'react';
import type { ComponentType } from '../../shared/registry/renderer-registry';

export interface FormFactoryProps {
  schema: FormSchema;
  components?: Record<string, ComponentConfig>;
  renderers?: Partial<Record<ComponentType, React.ComponentType<any>>>;
  externalContext?: Record<string, any>;
  formContext: any;
  initialValues?: Record<string, any>;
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
  renderers = {},
  externalContext = {}, 
  formContext,
  initialValues
}: FormFactoryProps) {
  
  useEffect(() => {
    if (initialValues !== undefined) {
      const defaultValues = {
        ...buildInitialValuesFromSchema(schema),
        ...initialValues,
      };
      formContext.reset(defaultValues);
    }
  }, [formContext, initialValues, schema]);

  const content = (
    <SpectraProvider 
      components={components}
      renderers={renderers}
      schema={schema}
      externalContext={externalContext}
    >
      {getOrderedProperties(schema.properties).map(([key, section]) => (
        <FormComponentRenderer key={key} componentKey={key} schema={section} />
      ))}
      <DebugPanel />
      <DebugButton />
    </SpectraProvider>
  );

  return (
    <DebugProvider>
      <FormProvider {...formContext}>
        {content}
      </FormProvider>
    </DebugProvider>
  );
} 