'use client';

import { useFormContext } from 'react-hook-form';
import { useSpectra } from '../../provider/hooks';
import { RendererOrchestrator } from '../../shared/renderers/renderer-orchestrator';
import { MiddlewareFn } from '../middlewares/types';
import { withCpfValidation } from '../middlewares/with-cpf-validation';
import { withRules } from '../middlewares/withRules';
import { withDateRulesToProps } from '../middlewares/with-date-rules-to-props';
import { withOptions } from '../middlewares/with-options';
import { useDebug } from '../../debug/debug-context';

export const FormSetup = RendererOrchestrator(() => {
  const { watch } = useFormContext();
  const debug = useDebug();
  
  const { components, renderers, externalContext = {} } = useSpectra();
  
  const formState = watch();

  const fieldMiddlewares: MiddlewareFn[] = [
    withCpfValidation,
    withRules,
    withDateRulesToProps,
    withOptions,
  ];

  return {
    components,
    renderers,
    externalContext,
    state: formState,
    middlewares: fieldMiddlewares,
    debug,
  };
}); 