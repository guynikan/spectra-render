'use client';

import { FormProvider } from 'react-hook-form';
import { DebugProvider } from '../../debug/debug-context';
import { DebugPanel } from '../../debug/debug-panel';
import { DebugButton } from '../../debug/debug-button';
import { FormSetup } from '../renderers/form-setup';
import { SpectraProvider } from '../../provider/spectra-provider';
import type { RenderSpec } from '../../shared/registry/component-registry';
import type { FormSchema } from '../schemas/form-schema.types';
import { buildInitialValuesFromSchema } from '../../shared/utils/build-initial-values';
import { useEffect } from 'react';
import type { ComponentType } from '../../shared/registry/renderer-registry';

export interface FormFactoryProps {
  schema: FormSchema;
  components?: Record<string, RenderSpec>;
  renderers?: Partial<Record<ComponentType, React.ComponentType<any>>>;
  externalContext?: Record<string, any>;
  formContext: any;
  initialValues?: Record<string, any>;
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

  // Use the component name as key for proper resolution
  const rootComponentKey = (schema as any)['x-component'] || 'form-container';
  
  const content = (
    <SpectraProvider 
      components={components}
      renderers={renderers}
      schema={schema}
      externalContext={externalContext}
    >
      <FormSetup 
        key={rootComponentKey} 
        componentKey={rootComponentKey} 
        schema={schema} 
      />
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