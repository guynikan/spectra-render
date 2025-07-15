import type { SpectraConfig, ApiConfig, FactoryConfig, DebugConfig } from '../types/config.types';

/**
 * Configuração global do Spectra
 */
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

/**
 * Define configuração global do Spectra Render
 * Deve ser chamado uma vez na inicialização da aplicação
 * 
 * @example
 * ```typescript
 * import { setSpectraConfig } from '@spectra-render/core';
 * 
 * setSpectraConfig({
 *   api: {
 *     baseUrl: 'https://api.exemplo.com',
 *     defaultTenant: 'vanilla',
 *     environment: 'production',
 *   },
 *   factories: {
 *     form: {
 *       components: {
 *         InputText: createComponentConfig({
 *           component: AppInputTextField,
 *           type: 'field',
 *         }),
 *       },
 *     },
 *   },
 *   debug: {
 *     enabled: false,
 *     logComponentResolution: false,
 *   },
 * });
 * ```
 */
export const setSpectraConfig = (config: Partial<SpectraConfig>) => {
  globalConfig = {
    ...globalConfig,
    ...config,
    // Deep merge apenas quando os objetos existem
    ...(config.api && { api: { ...globalConfig.api, ...config.api } }),
    ...(config.factories && { 
      factories: {
        ...globalConfig.factories,
        ...config.factories,
        // Deep merge para form factory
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
        // Deep merge para menu factory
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
      }
    }),
    ...(config.debug && { debug: { ...globalConfig.debug, ...config.debug } }),
  };
  
};

/**
 * Obtém configuração global atual
 */
export const getSpectraConfig = (): SpectraConfig => globalConfig;

/**
 * Obtém configuração específica de API
 */
export const getApiConfig = (): ApiConfig | undefined => globalConfig.api;

/**
 * Obtém configuração específica de factories
 */
export const getFactoryConfig = (): FactoryConfig | undefined => globalConfig.factories;

/**
 * Obtém configuração específica do form factory
 */
export const getFormFactoryConfig = () => globalConfig.factories?.form;

/**
 * Obtém configuração específica do menu factory
 */
export const getMenuFactoryConfig = () => globalConfig.factories?.menu;

/**
 * Obtém configuração de debug
 */
export const getDebugConfig = (): DebugConfig => globalConfig.debug || {};

/**
 * Reset completo da configuração (útil para testes)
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