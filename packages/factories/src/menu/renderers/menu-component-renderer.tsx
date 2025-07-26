'use client';

import { useMenuFactory } from '../../provider/hooks';
import { useDebug } from '../../debug/debug-context';
import { createComponentRenderer } from '../../shared/renderers/create-component-renderer';
import { MiddlewareFn } from '../../form/middlewares/types';
import { withExternalVariables } from '../middlewares/with-external-variables';

export const MenuComponentRenderer = createComponentRenderer(() => {
  const { components } = useMenuFactory();
  const debug = useDebug();

  const menuMiddlewares: MiddlewareFn[] = [
    withExternalVariables,
  ];

  return {
    components,
    externalContext: {},
    state: {},
    middlewares: menuMiddlewares,
    debug,
  };
}); 