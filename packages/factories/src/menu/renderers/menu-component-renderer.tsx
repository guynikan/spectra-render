'use client';

import { useMenuFactory } from '../contexts/menu-factory-context';
import { createComponentRenderer } from '../../shared/renderers/create-component-renderer';
import { MiddlewareFn } from '../../form/middlewares/types';
import { withExternalVariables } from '../middlewares/with-external-variables';

export const MenuComponentRenderer = createComponentRenderer(() => {
  const { externalContext = {}, components: contextComponents } = useMenuFactory();
  
  // Use components from context first, then fallback to global registry
  // The global registry is accessed automatically in createComponentRenderer
  const components = contextComponents || {};

  const menuMiddlewares: MiddlewareFn[] = [
    withExternalVariables,
  ];

  return {
    components,
    externalContext,
    state: {}, // Menu doesn't have form state
    middlewares: menuMiddlewares,
    debug: undefined,
  };
}, 'menu'); 