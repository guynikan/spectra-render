# Plano de Migração - Form Factory v2 para Spectra Render

## Status do Progresso

### ✅ Etapa 1: Preparação da Estrutura Base - CONCLUÍDA
- Monorepo configurado com pnpm workspace
- Turbo configurado para otimização de builds
- Dois packages criados: `@spectra-render/factories` e `@spectra-render/core-integration`
- Build system funcionando com exports múltiplos
- Enforcement de pnpm habilitado
- 35 arquivos criados com estrutura base

### ✅ Etapa 2: Migração dos Componentes Core - CONCLUÍDA
- Migração do sistema de schemas do PortalNextGen-FormFactory
- Migração do component registry
- Migração dos renderers
- Foco na transferência dos componentes fundamentais

### ✅ Etapa 3: Migração dos Componentes de Formulário - **CONCLUÍDA**

#### 3.1 Migração do Form Composer ✅ **CONCLUÍDA**
- [x] Migrar `form-composer.tsx` para `packages/factories/src/form/composers/`
- [x] Abstrair dependências específicas do react-hook-form-mui
- [x] Criar interface para integração com bibliotecas de formulário
- [x] Adicionar suporte para diferentes providers de formulário
- [x] Criar base composer reutilizável em `packages/factories/src/shared/composers/`
- [x] Adicionar `react-hook-form` como peer dependency
- [x] Migrar utilitário `buildInitialValuesFromSchema` para `packages/factories/src/shared/utils/`
- [x] Adicionar testes de build - Build funcionando ✅

#### 3.2 Migração do Form Factory V2 ✅ **JÁ CONCLUÍDA** 
- [x] Migrar `form-factory-v2.tsx` para `packages/factories/src/form/factories/`
- [x] Migrar `form-factory-context.tsx` para `packages/factories/src/form/contexts/`
- [x] Refatorar para tornar independente do projeto atual
- [x] Criar interface para contexto externo
- [x] Criar base factory reutilizável em `packages/factories/src/shared/factories/`
- [x] Adicionar testes unitários para Form Factory V2

#### 3.3 Migração dos Componentes de Debug ✅ **CONCLUÍDA**
- [x] Migrar componentes de debug para `packages/factories/src/debug/`
- [x] Tornar debug opcional e configurável
- [x] Adicionar interface para personalização do debug
- [x] Criar `DebugProvider` com contexto configurável
- [x] Criar `DebugButton` framework-agnostic
- [x] Criar `DebugPanel` extensível e customizável
- [x] Criar `DebugLogBuffer` para gerenciamento eficiente de logs
- [x] Criar `DebugUtils` para cenários comuns de logging
- [x] Criar HOC `withDebug` para renderização condicional
- [x] Remover dependências do MUI
- [x] Integrar com FormComposer como componentes opcionais
- [x] Adicionar documentação completa e tipos TypeScript

### ✅ Etapa 4: Migração dos Hooks e Utilitários - **CONCLUÍDA**

#### 4.1 Migração dos Hooks Core ✅ **CONCLUÍDA**
- [x] **NÃO MIGRAR** `useUserSegments.ts` (específico da aplicação - Next.js, next-auth)
- [x] Migrar `useAvailableSegments.ts` para `packages/core-integration/src/hooks/` (abstrato)
- [x] Migrar `useSchemaFactory.ts` para `packages/core-integration/src/hooks/`
- [x] Migrar hooks relacionados a reações para `packages/factories/src/form/hooks/`
- [x] Criar hooks agnósticos para diferentes backends
- [x] Criar interface para configuração de API endpoints
- [x] Adicionar sistema de configuração injetável para endpoints
- [x] Criar sistema de configuração inline (`configureSpectra`)
- [x] Criar serviços abstratos para chamadas de API
- [x] Adicionar tratamento de erros consistente
- [x] Adicionar testes de build - Build funcionando ✅

#### 4.2 Migração dos Utilitários ✅ **CONCLUÍDA**
- [x] Migrar `build-initial-values.ts` para `packages/factories/src/utils/` ✅ **JÁ CONCLUÍDA**
- [x] Migrar utilitários de middleware para `packages/factories/src/utils/`
- [x] Migrar utilitários de validação para `packages/factories/src/utils/`
- [x] Criar utilitários independentes de framework
- [x] Criar sistema de configuração global com validação
- [x] Adicionar endpoints configuráveis baseados em `baseUrl`

### ✅ Etapa 5: Sistema de Integração com Backend - **CONCLUÍDA**

#### 5.1 Abstração do Sistema de Configuração ✅ **CONCLUÍDA**
- [x] Criar interface genérica para configuração
- [x] Abstrair sistema de segmentação (tenant, role, status, plan)
- [x] Criar adapters para diferentes backends
- [x] Migrar tipos de configuração para `packages/core-integration/src/types/`
- [x] Adicionar testes de build - Build funcionando ✅

#### 5.2 Sistema de Configuração Inline ✅ **CONCLUÍDA**
- [x] Criar interface TypeScript `SpectraConfig` para configuração
- [x] Implementar `configureSpectra()` para configuração inline
- [x] Implementar sistema de configuração global singleton
- [x] Adicionar validação de configuração usando Zod
- [x] Implementar cache interno da configuração
- [x] Criar hook interno `useSpectraConfig()` para uso pelos packages
- [x] Adicionar suporte para diferentes ambientes (dev, staging, prod)
- [x] Implementar fallbacks e configuração padrão
- [x] Adicionar `configureSpectraFromEnv()` para variáveis de ambiente
- [x] Adicionar validação completa com mensagens de erro detalhadas
- [x] Adicionar funções utilitárias de validação (`isValidSpectraConfig`, etc.)
- [x] **Roadmap Futuro**: Sistema de auto-discovery de arquivos de configuração

#### 5.3 Serviços de API ✅ **CONCLUÍDA**
- [x] Criar serviços genéricos para busca de schemas
- [x] Criar interface para diferentes provedores de API
- [x] Implementar cache e otimizações
- [x] Adicionar retry e error handling
- [x] Adaptar serviços para usar configuração injetável
- [x] Adicionar classe `ApiError` para tratamento consistente

#### 5.4 Hooks de Integração ✅ **CONCLUÍDA**
- [x] Criar hooks para diferentes tipos de backend
- [x] Criar hooks para gerenciamento de estado
- [x] Criar hooks para cache e sincronização
- [x] Adicionar configuração flexível
- [x] Criar convenience hooks (`useSchemaFactoryForm`, etc.)

### ✅ Etapa 6: Middlewares e Extensibilidade - **CONCLUÍDA**

#### 6.1 Sistema de Middlewares ✅ **CONCLUÍDA**
- [x] Migrar middlewares existentes para `packages/factories/src/middlewares/`
- [x] Criar interface para middlewares customizados
- [x] Implementar pipeline de middlewares configurável
- [x] Adicionar middlewares para validação, formatação, etc.
- [x] Criar `MiddlewarePipeline` class com prioridades
- [x] Implementar middlewares condicionais e por componente
- [x] Adicionar middlewares de validação (CPF, CNPJ, Email, Telefone)
- [x] Adicionar middlewares de opções dinâmicas
- [x] Criar sistema de cache para opções
- [x] Adicionar middlewares de formatação (moeda, data, máscaras)
- [x] Integrar com sistema de debug
- [x] Adicionar testes de build - Build funcionando ✅

#### 6.2 Sistema de Plugins ✅ **CONCLUÍDA**
- [x] Criar arquitetura de plugins para componentes
- [x] Criar arquitetura de plugins para validadores
- [x] Criar arquitetura de plugins para formatadores
- [x] Implementar registro dinâmico de plugins
- [x] Criar `PluginRegistry` com sistema de dependências
- [x] Adicionar plugins para middlewares
- [x] Implementar `ComponentPluginManager` para aplicação de plugins
- [x] Criar utilitários para criação de plugins
- [x] Adicionar sistema de inicialização e cleanup de plugins
- [x] Implementar plugins condicionais com validação
- [x] Criar exemplos completos de uso

### 🔄 Etapa 7: Testes e Documentação - **PRÓXIMA**

#### 7.1 Configuração de Testes
- [ ] Configurar Jest/Vitest para monorepo
- [ ] Configurar testes unitários para cada package
- [ ] Configurar testes de integração
- [ ] Configurar coverage reports
- [ ] Adicionar testes end-to-end com Playwright/Cypress

#### 7.2 Documentação
- [ ] Criar documentação de API para cada package
- [ ] Criar guia de migração para projetos existentes
- [ ] Criar exemplos de uso para diferentes cenários
- [ ] Criar documentação de arquitetura
- [ ] Criar changelog e versioning guidelines

### Etapa 8: Build e Distribuição

#### 8.1 Configuração de Build
- [ ] Configurar build otimizado para produção
- [ ] Configurar tree-shaking adequado
- [ ] Configurar builds separados para CommonJS e ESM
- [ ] Configurar minificação e otimização
- [ ] Configurar source maps

#### 8.2 Publicação
- [ ] Configurar CI/CD para builds automatizados
- [ ] Configurar publicação no GitHub Packages
- [ ] Configurar versionamento semântico
- [ ] Configurar release notes automáticas
- [ ] Configurar security scanning

### Etapa 9: Migração Incremental

#### 9.1 Compatibilidade Retroativa
- [ ] Criar layer de compatibilidade para API antiga
- [ ] Criar guia de migração step-by-step
- [ ] Implementar warnings para APIs deprecated
- [ ] Criar codemods para migração automática
- [ ] Adicionar testes para compatibilidade

#### 9.2 Migração Gradual
- [ ] Migrar formulários de teste primeiro
- [ ] Migrar formulários simples
- [ ] Migrar formulários complexos
- [ ] Migrar componentes customizados
- [ ] Validar performance e funcionalidade

### Etapa 10: Finalização

#### 10.1 Otimização
- [ ] Otimizar performance de renderização
- [ ] Otimizar bundle size
- [ ] Otimizar loading e lazy loading
- [ ] Implementar memoização adequada
- [ ] Adicionar performance monitoring

#### 10.2 Preparação para Produção
- [ ] Configurar monitoramento de erros
- [ ] Configurar logging e debugging
- [ ] Criar runbooks para troubleshooting
- [ ] Configurar alertas para problemas
- [ ] Realizar testes de stress e performance

## Dependências Principais

### Factories Package
- React 18+
- React Hook Form (peer dependency)
- TypeScript
- Immer (para state immutability)
- Zod (para validação de schemas)

### Core Integration Package
- React Query/SWR (para cache e fetching)
- Axios (para HTTP requests)
- TypeScript
- Lodash (utilitários)

### Development Tools
- Turbo (para otimização de builds em monorepo)
- pnpm (para gerenciamento de packages)
- tsup/rollup (para build otimizado)
- Jest/Vitest (para testes)
- Playwright/Cypress (para testes E2E)
- Zod (para validação de configuração)

## Considerações Técnicas

### Arquitetura e Separação de Responsabilidades
- **Factory-specific vs Generic**: Separar lógica específica de formulários de utilitários genéricos
- **Client-agnostic**: Não migrar hooks específicos da aplicação (useUserSegments, Next.js, etc.)
- **Configuração via Arquivo**: Sistema baseado em `spectra.config.ts` sem necessidade de React Providers
- **Registries Segregados**: Component registries separados por tipo de factory (form, menu, dashboard)
- **Composers Específicos**: Form Composer, Menu Composer, Dashboard Composer como implementações separadas

### Benefícios da Configuração Inline
- **Simplicidade**: Chamada única na raiz da aplicação
- **Imediata**: Sem necessidade de leitura de arquivos ou bundler plugins
- **Tipagem**: Configuração totalmente tipada com autocomplete
- **Runtime**: Configuração dinâmica baseada em environment variables
- **Zero Setup**: Funciona imediatamente sem configuração adicional
- **Flexibilidade**: Configuração condicional por ambiente

### Performance
- Implementar lazy loading para componentes
- Usar React.memo para componentes pesados
- Implementar virtualization para listas grandes
- Otimizar re-renders com useCallback/useMemo
- Turbo para otimização de builds em monorepo

### Acessibilidade
- Garantir suporte completo a ARIA
- Implementar navegação por teclado
- Adicionar suporte para screen readers
- Validar com ferramentas de acessibilidade

### Internacionalização
- Preparar arquitetura para i18n
- Abstrair strings hard-coded
- Implementar sistema de tradução
- Adicionar suporte para RTL

### Configuração e Integração
- **API Endpoints**: Sistema configurável via `configureSpectra()` para diferentes backends
- **Segmentação**: Abstrair lógica específica de tenant/role/status da aplicação
- **Environment Variables**: Configuração flexível para diferentes ambientes
- **Runtime Configuration**: Configuração dinâmica na inicialização da aplicação
- **Tipagem**: Interface TypeScript para configuração com validação em tempo de desenvolvimento
- **Roadmap**: Sistema de auto-discovery via arquivos de configuração (v2.0)

## Marcos da Migração

### Milestone 1: Estrutura Base (Semana 1-2) ✅ **CONCLUÍDO**
- ✅ Monorepo configurado
- ✅ Packages básicos criados
- ✅ Build system funcionando

### Milestone 2: Core Components (Semana 3-4)
- Componentes principais migrados
- Testes unitários básicos
- Documentação inicial

### Milestone 3: Integração (Semana 5-6)
- Sistema de integração funcionando
- Hooks principais migrados
- Testes de integração

### Milestone 4: Funcionalidades Avançadas (Semana 7-8)
- Middlewares e plugins
- Sistema de debug
- Testes end-to-end

### Milestone 5: Produção (Semana 9-10)
- Otimizações finais
- Documentação completa
- CI/CD configurado

## Riscos e Mitigações

### Riscos Técnicos
- **Incompatibilidade entre versões**: Manter peer dependencies flexíveis
- **Performance degradation**: Implementar benchmarks contínuos
- **Breaking changes**: Manter compatibilidade retroativa onde possível

### Riscos de Negócio
- **Tempo de migração**: Implementar migração incremental
- **Resistência à mudança**: Fornecer documentação e suporte adequados
- **Regressões**: Implementar testes abrangentes

## Exemplo de Uso da Nova Arquitetura

### Cliente usando o package (no projeto atual)
```typescript
// app/layout.tsx ou pages/_app.tsx (configuração uma vez)
import { configureSpectra } from '@spectra-render/core-integration';

// Configure Spectra uma vez na raiz da aplicação
configureSpectra({
  apiEndpoints: {
    byContext: process.env.NEXT_PUBLIC_API_URL + '/by-context',
    segmentsAvailable: process.env.NEXT_PUBLIC_API_URL + '/segments-available',
  },
  defaultTenant: process.env.NEXT_PUBLIC_TENANT,
  environment: process.env.NODE_ENV,
  cache: {
    staleTime: 5 * 60 * 1000, // 5 minutos
    retry: 2,
  },
  debug: process.env.NODE_ENV === 'development',
});

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
```

### Validação de Configuração
```typescript
// packages/core-integration/src/config/config-validator.ts
import { z } from 'zod';

const SpectraConfigSchema = z.object({
  baseUrl: z.string().url(),
  defaultTenant: z.string().optional(),
  environment: z.enum(['development', 'staging', 'production']).optional(),
  cache: z.object({
    staleTime: z.number().optional(),
    retry: z.number().optional(),
  }).optional(),
  debug: z.boolean().optional(),
});

export function validateSpectraConfig(config: unknown): SpectraConfig {
  try {
    return SpectraConfigSchema.parse(config);
  } catch (error) {
    throw new Error(`Configuração inválida: ${error.message}`);
  }
}
```

### Como os Hooks Consomem a Configuração
```typescript
// packages/core-integration/src/hooks/use-schema-factory.ts
import { useSpectraConfig } from '../config/config-loader';

export function useSchemaFactory(factoryType: string, config: SchemaConfig) {
  const { baseUrl, defaultTenant, cache } = useSpectraConfig();
  
  // Constrói o endpoint específico a partir do baseUrl
  const byContextEndpoint = `${baseUrl}/by-context`;
  
  const { data } = useQuery({
    queryKey: ['schema', factoryType, config],
    queryFn: () => fetchSchema(byContextEndpoint, {
      ...config,
      defaultTenant,
    }),
    staleTime: cache?.staleTime || 5 * 60 * 1000,
    retry: cache?.retry || 2,
  });

  return { data };
}
```

```typescript
// packages/core-integration/src/hooks/use-available-segments.ts
import { useSpectraConfig } from '../config/config-loader';

export function useAvailableSegments(segmentValues: any) {
  const { baseUrl, defaultTenant, cache } = useSpectraConfig();
  
  // Constrói o endpoint específico a partir do baseUrl
  const segmentsEndpoint = `${baseUrl}/segments-available`;
  
  const { data } = useQuery({
    queryKey: ['segments', segmentValues],
    queryFn: () => fetchSegments(segmentsEndpoint, {
      ...segmentValues,
      defaultTenant,
    }),
    staleTime: cache?.staleTime || 5 * 60 * 1000,
    retry: cache?.retry || 2,
  });

  return { data };
}
```

```typescript
// components/form-fieldset.tsx
import { FormComposer, FormFactoryV2 } from '@spectra-render/factories/form';
import { useSchemaFactory } from '@spectra-render/core-integration';

export function FormFieldset() {
  const { data: schema } = useSchemaFactory('form', {
    module: 'participant_settings',
    configurationSlug: 'basic_informations',
  });

  return (
    <FormComposer schema={schema} onSubmit={handleSubmit}>
      {({ formContext }) => (
        <FormFactoryV2 
          components={customComponents}
          externalContext={externalContext}
        />
      )}
    </FormComposer>
  );
}
```

### Configuração TypeScript
```typescript
// @spectra-render/core-integration/types
export interface SpectraConfig {
  baseUrl: string; // Base URL da API (ex: https://api.exemplo.com)
  defaultTenant?: string;
  environment?: 'development' | 'staging' | 'production';
  cache?: {
    staleTime?: number;
    retry?: number;
    retryDelay?: number;
  };
  debug?: boolean;
}

// Endpoints conhecidos que são construídos internamente a partir do baseUrl:
// - ${baseUrl}/by-context
// - ${baseUrl}/segments-available
```

### Sistema de Configuração Inline
```typescript
// @spectra-render/core-integration/config/config-loader.ts
import { SpectraConfig } from '../types/config';

let globalConfig: SpectraConfig | null = null;

export function configureSpectra(config: SpectraConfig): void {
  // 1. Valida configuração usando Zod
  // 2. Merge com configuração padrão
  // 3. Armazena globalmente
  globalConfig = { ...getDefaultConfig(), ...config };
}

// Uso interno nos hooks
export function useSpectraConfig(): SpectraConfig {
  if (!globalConfig) {
    throw new Error('Spectra não configurado. Chame configureSpectra() primeiro.');
  }
  return globalConfig;
}
```

### Configuração Avançada (Opcional)
```typescript
// app/layout.tsx - Configuração por ambiente
import { configureSpectra } from '@spectra-render/core-integration';

// Configuração dinâmica por ambiente
configureSpectra({
  baseUrl: process.env.NODE_ENV === 'production' 
    ? 'https://api.prod.com'
    : 'https://api.dev.com',
  defaultTenant: process.env.NEXT_PUBLIC_TENANT || 'vanilla',
  environment: process.env.NODE_ENV,
  cache: {
    staleTime: process.env.NODE_ENV === 'production' ? 10 * 60 * 1000 : 30 * 1000,
    retry: process.env.NODE_ENV === 'production' ? 3 : 1,
  },
  debug: process.env.NODE_ENV === 'development',
});

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
```

### Estrutura de exports dos packages
```typescript
// @spectra-render/factories/form
export { FormComposer } from './composers/form-composer';
export { FormFactoryV2 } from './factories/form-factory-v2';
export { createFormRegistry } from './registry/form-registry';

// @spectra-render/factories/menu (futuro)
export { MenuComposer } from './composers/menu-composer';
export { MenuFactoryV2 } from './factories/menu-factory-v2';

// @spectra-render/core-integration
export { configureSpectra } from './config/config-loader';
export { useSchemaFactory } from './hooks/use-schema-factory';
export { useAvailableSegments } from './hooks/use-available-segments';
export type { SpectraConfig } from './types/config';
```

## Arquivos que NÃO devem ser migrados

### Específicos da Aplicação Atual
- [ ] `useUserSegments.ts` - Dependente de Next.js, next-auth, hooks específicos
- [ ] `useSessionRole.ts` - Específico do sistema de autenticação atual
- [ ] `useUserSummary.ts` - Específico da API atual
- [ ] `useGetUserInfoQuery.ts` - Específico da API atual
- [ ] `useLocale.ts` - Específico do sistema de localização atual
- [ ] Configurações específicas de tenant em `src/config/segments/`
- [ ] Sistema de configuração baseado em arquivos JSON estáticos

### Dependências Específicas do Projeto
- [ ] Componentes específicos do MUI sem abstração
- [ ] Hooks dependentes de `next-auth`
- [ ] Configurações hardcoded do ambiente atual
- [ ] Validações específicas do domínio de negócio

## Resumo das Melhorias Implementadas

### 1. ✅ **Turbo incluído** para otimização de builds
### 2. ✅ **Arquitetura segregada** por tipo de factory
### 3. ✅ **Sistema de configuração inline** (configureSpectra)
### 4. ✅ **Separação client-agnostic** (não migra dependências específicas)
### 5. ✅ **Estrutura preparada** para múltiplos factories (form, menu, dashboard)
### 6. ✅ **Validação de configuração** e roadmap para auto-discovery

### Vantagens da Configuração Inline vs Provider React:
- **Simplicidade**: Não precisa wrapping da aplicação
- **Imediata**: Funciona sem setup adicional de bundler plugins
- **Performance**: Não adiciona camada extra no React tree
- **Flexibilidade**: Suporta configuração dinâmica por ambiente
- **Developer Experience**: Autocomplete e validação em tempo de desenvolvimento
- **Roadmap**: Evolução futura para arquivos de configuração (v2.0)

## Próximos Passos

1. **Revisar e aprovar** este plano com a equipe
2. **Configurar** o ambiente de desenvolvimento
3. **Iniciar** com a Etapa 1: Preparação da Estrutura Base
4. **Executar** as etapas sequencialmente
5. **Monitorar** progresso e ajustar conforme necessário

---

*Este documento deve ser atualizado conforme o progresso da migração e descobertas durante o desenvolvimento.* 
