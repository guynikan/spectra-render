import { MiddlewareFn } from './types';

export const withPhoneValidation: MiddlewareFn = (props, schema, context) => {
  const isPhone = schema['x-component'] === 'InputPhone';

  if (!isPhone) return props;

  const newProps = {
    ...props,
    mask: '(00)00000-0000',
    rules: {
      ...props.rules,
      pattern: {
        value: /^\(\d{2}\)\d{5}-\d{4}$/,
      },
    },
  };

  return newProps;
}; 