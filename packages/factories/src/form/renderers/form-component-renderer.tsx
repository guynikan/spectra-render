'use client';

import { useFormContext } from 'react-hook-form';
import { useFormFactory } from '../../provider/hooks';
import { useDebugConfig } from '../../provider/hooks';
import { useFormFactoryContext } from '../contexts/form-factory-context';
import { createComponentRenderer } from '../../shared/renderers/create-component-renderer';
import { MiddlewareFn } from '../middlewares/types';
import { withCpfValidation } from '../middlewares/with-cpf-validation';
import { withRules } from '../middlewares/withRules';
import { withDateRulesToProps } from '../middlewares/with-date-rules-to-props';
import { withOptions } from '../middlewares/with-options';

export const FormComponentRenderer = createComponentRenderer(() => {
  const { watch } = useFormContext();
  const debug = useDebugConfig();
  const { components: globalComponents, renderers: globalRenderers } = useFormFactory();
  
  // Get local overrides from FormFactoryContext
  const localContext = useFormFactoryContext();
  const { components: localComponents = {}, renderers: localRenderers = {}, externalContext = {} } = localContext;
  
  const formState = watch();

  const fieldMiddlewares: MiddlewareFn[] = [
    withCpfValidation,
    withRules,
    withDateRulesToProps,
    withOptions,
  ];

  // Merge global and local configurations (local overrides global)
  const mergedComponents = { ...globalComponents, ...localComponents };
  const mergedRenderers = { ...globalRenderers, ...localRenderers };

  return {
    components: mergedComponents,
    renderers: mergedRenderers,
    externalContext,
    state: formState,
    middlewares: fieldMiddlewares,
    debug,
  };
}); 