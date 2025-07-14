import { useEffect } from 'react';
import { useWatch, useFormContext } from 'react-hook-form';
import jexl from 'jexl';
import { runDefaultReactions } from './default/index';
import { useFormFactory } from '../contexts/form-factory-context';
import { RuntimeReactionContext } from './types';
import { useDebug } from '../../debug/debug-context';
import { cleanJexlExpression } from '../utils/expression-cleaner';

interface UseReactionsProps {
  fieldKey: string;
  schema: any;
  setFieldProps: (fieldKey: string, props: Record<string, any>) => void;
}

export function useReactions({ fieldKey, schema, setFieldProps }: UseReactionsProps) {
  const form = useFormContext();
  const formValues = useWatch();
  const { schema: fullSchema } = useFormFactory();
  const debug = useDebug();

  useEffect(() => {
    const ctx: RuntimeReactionContext = {
      fieldKey,
      schema,
      fullSchema,
      form,
      setFieldProps,
      debug,
    };

    // Executa reações padrão (imperativas)
    runDefaultReactions(ctx);

    // Executa x-reactions declarativas (via JEXL)
    const reactions = schema['x-reactions'];
    if (reactions && typeof reactions === 'object') {
      const dynamicProps: Record<string, any> = {};
      const context = { $form: form.getValues() };

      for (const [prop, rawExpression] of Object.entries(reactions)) {
        if (typeof rawExpression === 'string') {
          const cleanExpression = cleanJexlExpression(rawExpression);
          try {
            jexl.eval(cleanExpression, context).then((value) => {
              dynamicProps[prop] = value;
              setFieldProps(fieldKey, dynamicProps);
              // Loga declarative reaction
              if (debug?.isEnabled) {
                debug.buffer.add({
                  type: 'reaction',
                  componentKey: fieldKey,
                  data: {
                    type: 'declarative',
                    expression: cleanExpression,
                    context: {
                      prop,
                      formValues: form.getValues(),
                      schema,
                    },
                    result: value,
                  },
                  timestamp: Date.now(),
                });
              }
            });
          } catch (err) {
            console.warn(`Erro ao avaliar '${cleanExpression}' para '${prop}'`, err);
          }
        }
      }
    }
  }, [formValues]);
} 