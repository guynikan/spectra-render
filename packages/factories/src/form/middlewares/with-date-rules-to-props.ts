import { MiddlewareFn } from './types';
import dayjs from 'dayjs';

export const withDateRulesToProps: MiddlewareFn = (props, schema) => {
  const isDatePicker = schema['x-component'] === 'DatePicker';

  if (!isDatePicker) return props;

  const minDate = props.rules?.minDate ? dayjs(props.rules.minDate) : undefined;
  const maxDate = props.rules?.maxDate ? dayjs(props.rules.maxDate) : undefined;

  return {
    ...props,
    minDate,
    maxDate,
  };
}; 