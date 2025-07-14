/**
 * Remove as chaves duplas {{ }} das expressões para compatibilidade com JEXL
 *
 * @param expression - A expressão que pode conter {{ }}
 * @returns A expressão limpa sem {{ }}
 *
 * @example
 * cleanJexlExpression("{{ !$form.enabled }}") // returns "!$form.enabled"
 * cleanJexlExpression("$form.value > 10") // returns "$form.value > 10"
 */
export function cleanJexlExpression(expression: string): string {
  if (typeof expression !== 'string') {
    return expression;
  }

  return expression.replace(/^\{\{\s*(.+?)\s*\}\}$/, '$1').trim();
} 