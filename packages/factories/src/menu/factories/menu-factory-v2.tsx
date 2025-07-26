'use client';


import { MenuSchema } from '../schemas/menu-schema.types';
import { MenuComponentRenderer } from '../renderers/menu-component-renderer';
import { ComponentConfig } from '../../shared/registry/component-registry';

interface MenuFactoryV2Props {
  schema: MenuSchema;
  components?: Record<string, ComponentConfig>;
  externalContext?: Record<string, any>;
}

function getOrderedProperties(properties: MenuSchema['properties']) {
  return Object.entries(properties).sort(([, a], [, b]) => {
    const orderA = a?.['x-ui']?.order ?? 0;
    const orderB = b?.['x-ui']?.order ?? 0;
    return orderA - orderB;
  });
}

export function MenuFactoryV2({ schema, components, externalContext }: MenuFactoryV2Props) {
  return (
    <>
      {getOrderedProperties(schema.properties).map(([key, section]) => (
        <MenuComponentRenderer key={key} componentKey={key} schema={section} />
      ))}
    </>
  );
} 