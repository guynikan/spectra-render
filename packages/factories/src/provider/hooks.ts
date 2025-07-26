import { useContext } from 'react';
import { SpectraContext } from './spectra-context';

export const useSpectraContext = () => {
  const context = useContext(SpectraContext);
  if (!context) {
    throw new Error('useSpectraContext must be used within a SpectraProvider');
  }
  return context;
};

export const useFormFactory = () => {
  const { components, renderers, schema } = useSpectraContext();
  return { components, renderers, schema };
};

export const useMenuFactory = () => {
  const { components, renderers, schema } = useSpectraContext();
  return { components, renderers, schema };
};

export const useDebugConfig = () => {
  const { debug } = useSpectraContext();
  return debug;
};

export const useSchema = () => {
  const { schema } = useSpectraContext();
  return schema;
}; 