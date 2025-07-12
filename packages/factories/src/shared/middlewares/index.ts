/**
 * Sistema de middlewares para transformação de props e validação
 * Migrado e aprimorado do projeto original
 */

/**
 * Contexto disponível para middlewares
 */
export interface MiddlewareContext {
  /** Estado atual do formulário */
  formState: Record<string, any>;
  /** Contexto externo fornecido pela aplicação */
  externalContext: Record<string, any>;
  /** Sistema de debug (opcional) */
  debug?: {
    isEnabled: boolean;
    buffer: {
      add: (entry: any) => void;
    };
  };
}

/**
 * Função de middleware que transforma props baseado no schema e contexto
 */
export type MiddlewareFn = (
  props: Record<string, any>,
  schema: any,
  context: MiddlewareContext,
) => Record<string, any>;

/**
 * Configuração para um middleware
 */
export interface MiddlewareConfig {
  name: string;
  middleware: MiddlewareFn;
  priority?: number; // Menor = executado primeiro
  condition?: (schema: any, context: MiddlewareContext) => boolean;
}

/**
 * Pipeline de middlewares configurável
 */
export class MiddlewarePipeline {
  private middlewares: MiddlewareConfig[] = [];

  /**
   * Adiciona um middleware ao pipeline
   */
  add(config: MiddlewareConfig): void {
    this.middlewares.push(config);
    // Ordena por prioridade
    this.middlewares.sort((a, b) => (a.priority || 0) - (b.priority || 0));
  }

  /**
   * Remove um middleware do pipeline
   */
  remove(name: string): void {
    this.middlewares = this.middlewares.filter(m => m.name !== name);
  }

  /**
   * Aplica todos os middlewares em ordem
   */
  apply(
    props: Record<string, any>,
    schema: any,
    context: MiddlewareContext,
  ): Record<string, any> {
    return this.middlewares.reduce((currentProps, config) => {
      // Verifica condição se existe
      if (config.condition && !config.condition(schema, context)) {
        return currentProps;
      }

      const transformedProps = config.middleware(currentProps, schema, context);
      
      // Log do middleware se debug estiver habilitado
      if (context.debug?.isEnabled) {
        context.debug.buffer.add({
          type: 'middleware',
          componentKey: schema?.name || schema?.['x-component'] || 'unknown',
          data: {
            middleware: config.name,
            before: currentProps,
            after: transformedProps,
            schema,
          },
          timestamp: Date.now(),
        });
      }

      return {
        ...context, // Preserva contexto
        ...currentProps,
        ...transformedProps,
      };
    }, props);
  }

  /**
   * Obtém lista de middlewares registrados
   */
  getMiddlewares(): MiddlewareConfig[] {
    return [...this.middlewares];
  }

  /**
   * Limpa todos os middlewares
   */
  clear(): void {
    this.middlewares = [];
  }
}

/**
 * Função utilitária para aplicar middlewares (compatibilidade com código original)
 */
export function applyMiddlewares(
  props: Record<string, any>,
  schema: any,
  middlewares: MiddlewareFn[],
  context: MiddlewareContext,
): Record<string, any> {
  return middlewares.reduce((currentProps, middleware) => {
    const transformedProps = middleware(currentProps, schema, context);
    return {
      ...context,
      ...currentProps,
      ...transformedProps,
    };
  }, props);
}

/**
 * Pipeline global padrão para middlewares
 */
export const defaultMiddlewarePipeline = new MiddlewarePipeline();

/**
 * Hook para criar pipelines de middleware customizados
 */
export function createMiddlewarePipeline(): MiddlewarePipeline {
  return new MiddlewarePipeline();
}

/**
 * Utilitário para criar middleware condicional
 */
export function createConditionalMiddleware(
  name: string,
  condition: (schema: any, context: MiddlewareContext) => boolean,
  middleware: MiddlewareFn,
  priority?: number,
): MiddlewareConfig {
  return {
    name,
    middleware,
    priority,
    condition,
  };
}

/**
 * Utilitário para criar middleware baseado em componente
 */
export function createComponentMiddleware(
  name: string,
  componentName: string,
  middleware: MiddlewareFn,
  priority?: number,
): MiddlewareConfig {
  return createConditionalMiddleware(
    name,
    (schema) => schema?.['x-component'] === componentName,
    middleware,
    priority,
  );
} 