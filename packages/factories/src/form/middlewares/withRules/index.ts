import { MiddlewareFn } from '../types';
import dayjs from 'dayjs';
import { iterateRules } from './iterate-rules';

export const withRules: MiddlewareFn = (
  props: Record<string, any>,
  schema: any,
  context: { formState: Record<string, any>; externalContext: Record<string, any> },
) => {
  const rules = schema['x-rules'];
  if (!rules || typeof rules !== 'object') {
    return props;
  }

  const $form = context.formState || {};
  const $external = context.externalContext || {};
  const $now = dayjs();

  const evaluatedRules = iterateRules({
    rules,
    $form,
    $external,
    $now,
  });

  return {
    ...props,
    rules: {
      ...props.rules,
      ...evaluatedRules,
    },
  };
}; 