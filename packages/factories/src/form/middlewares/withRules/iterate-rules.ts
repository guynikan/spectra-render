import { processValidate } from './process-validate';
import { processRule } from './process-rule';
import { cleanJexlExpression } from '../../utils/expression-cleaner';

export function iterateRules({
  rules,
  $form,
  $external,
  $now,
}: {
  rules: Record<string, any>;
  $form: any;
  $external: any;
  $now: any;
}) {
  const evaluatedRules: Record<string, any> = {};

  for (const [key, rawRule] of Object.entries(rules)) {
    const isExpression = typeof rawRule === 'string' && rawRule.trim().startsWith('{{');
    const expression = isExpression ? cleanJexlExpression(rawRule.trim()) : null;

    if (key === 'validate' && expression) {
      evaluatedRules.validate = processValidate({
        expression,
        $form,
        $external,
        $now,
      });
      continue;
    }

    if (expression) {
      evaluatedRules[key] = processRule({
        expression,
        $form,
        $external,
        $now,
      });
    } else {
      evaluatedRules[key] = rawRule;
    }
  }

  return evaluatedRules;
} 