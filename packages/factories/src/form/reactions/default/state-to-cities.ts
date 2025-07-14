import { DefaultReaction } from '../types';

// TODO: Implementar easy-location-br ou similar quando necessário
// import { City, getStateCities } from 'easy-location-br';

function findFieldInSchema(
  properties: Record<string, any> | undefined,
  fieldKey: string,
): any | undefined {
  if (!properties) return undefined;
  for (const [key, value] of Object.entries(properties)) {
    if (key === fieldKey) return value;
    if (value && typeof value === 'object' && value.properties) {
      const found = findFieldInSchema(value.properties, fieldKey);
      if (found) return found;
    }
  }
  return undefined;
}

export const stateToCities: DefaultReaction = ({
  fieldKey,
  schema,
  fullSchema,
  form,
  setFieldProps,
  debug,
}) => {
  if (
    fieldKey === 'city' &&
    schema?.['x-component-props']?.options === 'cities' &&
    findFieldInSchema(fullSchema?.properties, 'state')
  ) {
    const formValues = form.getValues();
    const selectedState = formValues.state;
    if (typeof selectedState === 'string') {
      // TODO: Implementar getStateCities quando easy-location-br for adicionado
      // const allCitiesFromState = getStateCities(selectedState);
      // const newOptions = allCitiesFromState.map((city: City) => city.name);
      const newOptions = [`${selectedState} - Placeholder Cities`]; // Placeholder temporário
      
      setFieldProps(fieldKey, { options: newOptions });
      try {
        if (debug?.isEnabled) {
          debug.buffer.add({
            type: 'reaction',
            componentKey: fieldKey,
            data: {
              type: 'default',
              after: { options: newOptions },
              context: {
                selectedState,
                formValues,
                reaction: 'stateToCities',
              },
            },
            timestamp: Date.now(),
          });
        }
      } catch {}
    }
  }
}; 