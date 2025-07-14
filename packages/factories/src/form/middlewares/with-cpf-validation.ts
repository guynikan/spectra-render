import { MiddlewareFn } from './types';
import { validateCPF } from '../validators/validate-cpf';

export const withCpfValidation: MiddlewareFn = (props, schema, context) => {
  const isCpf = schema['x-component'] === 'InputCpf';

  if (!isCpf) return props;

  const newProps = {
    ...props,
    mask: props.mask || '000.000.000-00',
    rules: {
      ...props.rules,
      validate: {
        ...props.rules?.validate,
        cpf: (value: string) => (props.required ? validateCPF(value) : true),
      },
    },
  };

  try {
    if (context.debug?.isEnabled) {
      context.debug.buffer.add({
        type: 'middleware',
        componentKey: schema?.name || schema?.['x-component'] || '',
        data: {
          before: props,
          after: newProps,
          context: { middleware: 'withCpfValidation' },
        },
        timestamp: Date.now(),
      });
    }
  } catch {}

  return newProps;
}; 