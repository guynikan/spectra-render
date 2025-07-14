/**
 * @spectra-render/core-integration
 * 
 * Integration system for configuration of backends and state management
 * for Spectra Render factories.
 */

// Configuration system
export * from './config';

// Service integrations 
export * from './services';

// React hooks
export * from './hooks';

// Types
export * from './types';

// Validation
export {
  isValidSpectraConfig,
  validateSpectraConfig, 
  createConfigFromEnv,
} from './config/validation';

// Temporary placeholder
export const CoreIntegration = {
  version: '2.0.0',
  status: 'migrated',
}; 