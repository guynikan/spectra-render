import type { SpectraConfig, ApiConfig, FactoryConfig, DebugConfig } from '../types/config.types';

let globalConfig: SpectraConfig = {
  factories: {
    form: {
      components: {},
    },
    menu: {
      components: {},
    },
  },
  debug: {
    enabled: process.env.NODE_ENV === 'development',
    showUnknownComponents: true,
    logComponentResolution: false,
    logApiCalls: false,
  },
};

export const setSpectraConfig = (config: Partial<SpectraConfig>) => {
  globalConfig = {
    ...globalConfig,
    ...config,
    // Deep merge just when the objects exist
    ...(config.api && { api: { ...globalConfig.api, ...config.api } }),
    ...(config.factories && { 
      factories: {
        ...globalConfig.factories,
        ...config.factories,
        // Deep merge for form factory
        ...(config.factories.form && {
          form: {
            ...globalConfig.factories?.form,
            ...config.factories.form,
            ...(config.factories.form.components && {
              components: {
                ...globalConfig.factories?.form?.components,
                ...config.factories.form.components,
              },
            }),
          },
        }),
        // Deep merge for menu factory
        ...(config.factories.menu && {
          menu: {
            ...globalConfig.factories?.menu,
            ...config.factories.menu,
            ...(config.factories.menu.components && {
              components: {
                ...globalConfig.factories?.menu?.components,
                ...config.factories.menu.components,
              },
            }),
          },
        }),
      },
    }),
    ...(config.debug && { debug: { ...globalConfig.debug, ...config.debug } }),
  };
};

/**
 * Get current global config
 */
export const getSpectraConfig = (): SpectraConfig => globalConfig;

/**
 * Get specific API config
 */
export const getApiConfig = (): ApiConfig | undefined => globalConfig.api;

/**
 * Get specific factories config
 */
export const getFactoryConfig = (): FactoryConfig | undefined => globalConfig.factories;

/**
 * Get specific form factory config
 */
export const getFormFactoryConfig = () => {
  const result = globalConfig.factories?.form;
  return result;
};

/**
 * Get specific menu factory config
 */
export const getMenuFactoryConfig = () => {
  const result = globalConfig.factories?.menu;
  return result;
};

/**
 * Debug function to get direct reference to globalConfig
 * @internal
 */
export const getGlobalConfigDebug = () => {
  return {
    instanceId: 'core', // Removed INSTANCE_ID as it's no longer defined
    globalConfig,
    globalConfigReference: globalConfig === globalConfig, // Should always be true
    factoriesReference: globalConfig.factories
  };
};

/**
 * Get debug config
 */
export const getDebugConfig = (): DebugConfig => globalConfig.debug || {};

/**
 * Reset complete config (useful for tests)
 * 
 * @internal
 */
export const resetSpectraConfig = () => {
  globalConfig = {
    factories: {
      form: {
        components: {},
      },
      menu: {
        components: {},
      },
    },
    debug: {
      enabled: process.env.NODE_ENV === 'development',
      showUnknownComponents: true,
      logComponentResolution: false,
      logApiCalls: false,
    },
  };
}; 