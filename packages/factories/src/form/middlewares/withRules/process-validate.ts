import { evaluateRuleAsync } from './evaluate-rule';

export function processValidate({
  expression,
  $form,
  $external,
  $now,
}: {
  expression: string;
  $form: any;
  $external: any;
  $now: any;
}) {
  return {
    custom: async (value: any) => {
      try {
        const result = await evaluateRuleAsync(expression, { $form, $external, $now, value });
        return result === true ? true : result || 'Invalid value';
      } catch (err) {
        return 'Validation error';
      }
    },
  };
} 