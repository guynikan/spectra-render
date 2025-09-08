import { ReactNode } from 'react';
import { getComponentRegistry } from '../../shared/registry/component-registry';
import { useSpectra } from '@/provider/hooks';

export interface SlotsSchema {
  [slotName: string]: {
    'x-component': string;
    'x-component-props'?: Record<string, any>;
  };
}

export function renderSlots(slots: SlotsSchema = {}): Record<string, ReactNode> {
  const { components } = useSpectra();
  const result: Record<string, ReactNode> = {};

  Object.entries(slots).forEach(([slotName, slotSchema]) => {
    // Pass components only if available, otherwise use default registry
    const registry = getComponentRegistry(undefined, components);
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