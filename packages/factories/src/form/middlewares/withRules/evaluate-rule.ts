import { Jexl } from '../../utils/jexl-config';

export function evaluateRuleSync(expression: string, context: any) {
  return Jexl.evalSync(expression, context);
}

export async function evaluateRuleAsync(expression: string, context: any) {
  return await Jexl.eval(expression, context);
} 