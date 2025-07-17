import { ReactNode } from 'react';
import { getComponentRegistry } from '../../shared/registry/component-registry';

export interface SlotsSchema {
  [slotName: string]: {
    'x-component': string;
    'x-component-props'?: Record<string, any>;
  };
}

export function renderSlots(slots: SlotsSchema = {}): Record<string, ReactNode> {
  const result: Record<string, ReactNode> = {};

  Object.entries(slots).forEach(([slotName, slotSchema]) => {
    const registry = getComponentRegistry();
    const slotComponentConfig = registry[slotSchema['x-component']];
    const Component = slotComponentConfig?.render;

    if (!Component) {
      console.warn(`Component not found for slot: ${slotSchema['x-component']}`);
      return;
    }

    result[slotName] = <Component key={slotName} {...slotSchema['x-component-props']} />;
  });

  return result;
} 