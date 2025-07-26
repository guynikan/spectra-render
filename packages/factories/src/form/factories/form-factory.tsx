'use client';

import { FormProvider } from 'react-hook-form';
import { FormFactoryContext } from '../contexts/form-factory-context';
import { DebugPanel } from '../../debug/debug-panel';
import { DebugButton } from '../../debug/debug-button';
import { FormComponentRenderer } from '../renderers/form-component-renderer';
import type { ComponentConfig } from '../../shared/registry/component-registry';
import type { FormSchema } from '../schemas/form-schema.types';
import { buildInitialValuesFromSchema } from '../../shared/utils/build-initial-values';
import { useEffect, useContext } from 'react';
import { SpectraContext } from '../../provider/spectra-context';

export interface FormFactoryProps {
  schema: FormSchema;
  components?: Record<string, ComponentConfig>;
  renderers?: Partial<Record<string, React.ComponentType<any>>>;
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
  
  const context = useContext(SpectraContext);
  
  let debug = { enabled: false };
  
  if (context) {
    debug = context.debug;
  } else {
    console.warn('FormFactory: SpectraContext not available, using defaults');
  }
  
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
    <FormFactoryContext.Provider value={{ 
      schema, 
      components, 
      renderers,
      externalContext,
    }}>
      {getOrderedProperties(schema.properties).map(([key, section]) => (
        <FormComponentRenderer key={key} componentKey={key} schema={section} />
      ))}
      {debug.enabled && <DebugPanel />}
      {debug.enabled && <DebugButton />}
    </FormFactoryContext.Provider>
  );

  return (
    <FormProvider {...formContext}>
      {content}
    </FormProvider>
  );
} 