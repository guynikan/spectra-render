# Spectra Render

🚀 **Reusable Form Factory v2 and extensible rendering system**

A modern, TypeScript-first library for building dynamic forms, menus, and components with React and Material-UI.

## 📦 Packages

This is a monorepo containing the following packages:

| Package | Description | Version |
|---------|-------------|---------|
| [`@spectra-render/core`](./packages/core) | Core configuration and shared utilities | ![npm](https://img.shields.io/npm/v/@spectra-render/core) |
| [`@spectra-render/factories`](./packages/factories) | Form and menu factory components | ![npm](https://img.shields.io/npm/v/@spectra-render/factories) |
| [`@spectra-render/api-integration`](./packages/api-integration) | API integration hooks and services | ![npm](https://img.shields.io/npm/v/@spectra-render/api-integration) |

## 🚀 Quick Start

```bash
# Install the packages you need
npm install @spectra-render/core @spectra-render/factories

# Or with yarn
yarn add @spectra-render/core @spectra-render/factories

# Or with pnpm
pnpm add @spectra-render/core @spectra-render/factories
```

## 🏗️ Usage Example

```typescript
import { FormFactory } from '@spectra-render/factories/form';
import { SpectraConfig } from '@spectra-render/core';

// Configure Spectra
const config = new SpectraConfig({
  // your configuration
});

// Use the Form Factory
const MyApp = () => {
  return (
    <FormFactory
      schema={myFormSchema}
      onSubmit={handleSubmit}
    />
  );
};
```

## ✨ Features

- 🏭 **Dynamic Form Generation** - Create forms from JSON schemas
- 📋 **Menu Factories** - Generate navigation menus dynamically  
- 🎨 **Material-UI Integration** - Beautiful components out of the box
- 📝 **TypeScript Support** - Full type safety and IntelliSense
- 🔧 **Highly Configurable** - Customize every aspect
- 🧪 **Well Tested** - Comprehensive test coverage
- 📦 **Modular** - Use only what you need

## 🛠️ Development

This project uses:
- **pnpm** for package management
- **Turborepo** for build orchestration
- **Changesets** for versioning and publishing
- **TypeScript** for type safety
- **Vitest** for testing

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run tests
pnpm test

# Development mode
pnpm dev
```

## 📝 Documentation

- [Core Package](./packages/core/README.md)
- [Factories Package](./packages/factories/README.md)
- [API Integration Package](./packages/api-integration/README.md)

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines for more details.

## 📄 License

**Proprietary Software** - All rights reserved.

This software is proprietary and confidential. Unauthorized copying, distribution, or use is strictly prohibited. See [LICENSE](./LICENSE) for full terms.

For commercial licensing inquiries, please contact us at [your-email@example.com]. 