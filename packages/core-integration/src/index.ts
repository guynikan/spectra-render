/**
 * @spectra-render/core-integration
 * 
 * Package para integração com diferentes backends e sistemas de configuração
 * Fornece hooks e serviços abstratos para buscar schemas e configurações
 */

// Configuração
export { 
  configureSpectra, 
  configureSpectraFromEnv,
  getSpectraConfig, 
  resetSpectraConfig,
  getApiEndpoints 
} from './config';

// Validação
export {
  validateSpectraConfig,
  validatePartialSpectraConfig,
  isValidSpectraConfig,
  createConfigFromEnv,
} from './config/validation';

// Tipos
export type {
  SpectraConfig,
  SegmentValue,
  SegmentsAvailableResponse,
  UserSegmentValues,
  SegmentGUIDs,
  FactoryType,
  SchemaConfig,
  SchemaByContextParams,
  ConfigurationData,
  SchemaByContextResponse,
  UseAvailableSegmentsReturn,
  UseSchemaByContextReturn,
  UseSchemaFactoryReturn,
} from './types';

// Hooks
export {
  useAvailableSegments,
  useSchemaByContext,
  useSchemaFactory,
  useSchemaFactoryForm,
  useSchemaFactoryMenu,
  useSchemaFactoryFeatureFlags,
} from './hooks';

// Serviços
export {
  fetchSegmentsAvailable,
  fetchSchemaByContext,
  ApiError,
  apiCall,
} from './services';

// Temporary placeholder
export const CoreIntegration = {
  version: '2.0.0',
  status: 'migrating',
}; 