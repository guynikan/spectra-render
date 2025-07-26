'use client';

import { FormProvider } from 'react-hook-form';
import { useSpectraContext } from '../../provider/hooks';
import { DebugPanel } from '../../debug/debug-panel';
import { DebugButton } from '../../debug/debug-button';
import { FormComponentRenderer } from '../renderers/form-component-renderer';
import type { FormSchema } from '../schemas/form-schema.types';

export interface FormFactoryProps {
  schema: FormSchema;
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
  formContext 
}: FormFactoryProps) {
  const { debug } = useSpectraContext();

  return (
    <FormProvider {...formContext}>
      {getOrderedProperties(schema.properties).map(([key, section]) => (
        <FormComponentRenderer key={key} componentKey={key} schema={section} />
      ))}
      {debug.enabled && <DebugPanel />}
      {debug.enabled && <DebugButton />}
    </FormProvider>
  );
} 