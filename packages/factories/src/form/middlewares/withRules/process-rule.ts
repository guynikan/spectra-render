import { evaluateRuleSync } from './evaluate-rule';

export function processRule({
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
  try {
    const result = evaluateRuleSync(expression, { $form, $external, $now });
    return result;
  } catch (err) {
    return undefined;
  }
} 