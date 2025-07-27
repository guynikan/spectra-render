import { useContext } from 'react';
import { SpectraContext } from './spectra-context';

export const useSpectraContext = () => {
  const context = useContext(SpectraContext);
  
  if (!context) {
    throw new Error('useSpectraContext must be used within a SpectraProvider');
  }
  
  return context;
};

export const useSpectra = () => {
  const { components, renderers, debug, schema, externalContext = {} } = useSpectraContext();
  return { components, renderers, debug, schema, externalContext };
};