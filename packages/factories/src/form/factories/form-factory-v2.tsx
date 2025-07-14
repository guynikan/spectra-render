'use client';

import { useFormFactory } from '../contexts/form-factory-context';
import { ComponentRenderer } from '../renderers/component-renderer';
import type { ComponentConfig } from '../registry/component-registry';
import type { FormSchema } from '../schemas/form-schema.types';

export interface FormFactoryV2Props {
  components?: Record<string, ComponentConfig>;
  externalContext?: Record<string, any>;
}

function getOrderedProperties(properties: FormSchema['properties']) {
  return Object.entries(properties).sort(([, a], [, b]) => {
    const orderA = a?.['x-ui']?.order ?? 0;
    const orderB = b?.['x-ui']?.order ?? 0;
    return orderA - orderB;
  });
}

export function FormFactoryV2({ components, externalContext }: FormFactoryV2Props) {
  const { schema } = useFormFactory();

  return (
    <>
      {getOrderedProperties(schema.properties).map(([key, section]) => (
        <ComponentRenderer key={key} componentKey={key} schema={section} />
      ))}
    </>
  );
} 