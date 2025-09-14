'use client';

import { useSpectra } from '../../provider/hooks';
import { RendererOrchestrator } from '../../shared/renderers/renderer-orchestrator';
import { MiddlewareFn } from '../../form/middlewares/types';
import { withExternalVariables } from '../middlewares/with-external-variables';

export const MenuSetup = RendererOrchestrator(() => {
  const { components } = useSpectra();

  const menuMiddlewares: MiddlewareFn[] = [
    withExternalVariables,
  ];

  return {
    components,
    externalContext: {},
    state: {},
    middlewares: menuMiddlewares,
    debug: undefined,
  };
}); 