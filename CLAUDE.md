# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Spectra Render Factories is a React-based dynamic rendering system that enables server-driven UI through JSON schemas. The project follows a monorepo structure with three main packages:

- **@vntrx/spectra-render-factories** (`packages/factories/`) - Core dynamic rendering system with FormFactory, MenuFactory, middleware pipeline, and debug tools
- **@vntrx/spectra-render-core** (`packages/core/`) - Shared configuration and base types
- **@vntrx/spectra-render-api-integration** (`packages/api-integration/`) - API integration utilities and hooks

## Development Commands

### Build System
```bash
# Build all packages (uses Turbo for orchestration)
pnpm build

# Development mode with hot reload
pnpm dev

# Clean all build artifacts
pnpm clean
```

### Testing & Quality
```bash
# Run all tests across packages
pnpm test

# Run specific package tests
pnpm --filter @vntrx/spectra-render-factories test

# Lint all packages
pnpm lint

# TypeScript type checking
pnpm type-check
```

### Package Management
```bash
# Install dependencies (uses pnpm workspaces)
pnpm install

# Add dependency to specific package
pnpm --filter @vntrx/spectra-render-factories add <package>

# Versioning and publishing
pnpm changeset
```

### Single Package Commands
When working within a specific package (e.g., `packages/factories/`):
```bash
# Build single package
pnpm build

# Watch mode for development
pnpm dev

# Run tests with vitest
pnpm test

# Lint package code
pnpm lint
```

## Architecture Overview

### Provider-Registry-Factory Pattern
The system uses a hierarchical architecture:

1. **SpectraProvider** - Context provider that manages component registries, renderers, middleware, and debug configuration
2. **Registry Systems** - Component, renderer, middleware, and reaction registries for dynamic resolution
3. **Factories** - FormFactory and MenuFactory that consume schemas and render components
4. **Rendering Pipeline** - Component renderers that apply middleware and handle reactions

### Key Architectural Components

**Form System** (`packages/factories/src/form/`):
- FormFactory: Main entry point for dynamic form rendering
- Middleware pipeline: Transforms props through `withRules`, `withCpfValidation`, `withOptions`, etc.
- Reaction system: Handles both declarative (schema-based) and imperative reactions
- Integration with react-hook-form for form state management

**Menu System** (`packages/factories/src/menu/`):
- MenuFactory: Renders dynamic navigation and menu structures
- Item renderer: Handles different menu item types
- External variable injection via middleware

**Shared Infrastructure** (`packages/factories/src/shared/`):
- Component registry: Dynamic component resolution
- Renderer registry: Custom rendering logic for different component types
- Utility functions for initial values and common operations

### Schema-Driven Architecture
Components are defined through JSON schemas with:
- `x-component`: Specifies which registered component to render
- `x-ui`: UI-specific properties (labels, ordering, styling)
- `x-rules`: JEXL-based conditional logic for validation, visibility, etc.
- `x-reactions`: Declarative state reactions
- `x-component-props`: Props passed directly to components

## Important Development Patterns

### Component Registration
All components must be registered using `createComponentConfig()`:
```typescript
const components = {
  InputText: createComponentConfig({
    component: TextField,
    type: 'field',
    displayName: 'InputText',
    defaultProps: { variant: 'outlined' }
  })
};
```

### Middleware System
Middleware is automatically applied in the rendering pipeline. Built-in middleware includes:
- `withRules`: JEXL expression evaluation for conditional logic
- `withCpfValidation`: Brazilian CPF validation
- `withOptions`: Dynamic option transformation
- `withDateRulesToProps`: Date field enhancements

### UI Library Agnostic Design
The system is designed to work with any UI library (Material-UI, Ant Design, custom components). Component wrappers handle the translation between schema properties and UI library props.

## Package Dependencies

**Core Dependencies:**
- React 18+ (peer dependency)
- react-hook-form 7.52.2 (required for form functionality)
- jexl 2.3.0 (expression evaluation)
- dayjs 1.11.13 (date handling)

**Development:**
- TypeScript 5.3.3
- Vitest for testing
- tsup for building
- ESLint for linting
- Turbo for build orchestration

## Testing Strategy

- Unit tests use Vitest
- Tests focus on component registration, middleware pipeline, and schema processing
- Run tests before committing changes with `pnpm test`

## Build Configuration

- Uses tsup with multiple output formats (CJS, ESM, types)
- Turbo handles build orchestration and caching
- Build depends on dependencies being built first (`dependsOn: ["^build"]`)
- Type checking depends on build completion for package references