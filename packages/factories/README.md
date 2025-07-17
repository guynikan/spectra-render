# @spectra-render/factories

Reusable factory components for forms, menus, and more. Built with React, Material-UI, and TypeScript.

## Installation

```bash
npm install @spectra-render/factories
```

## Usage

### Form Factory

```typescript
import { FormFactory } from '@spectra-render/factories/form';

const MyForm = () => {
  return (
    <FormFactory
      schema={myFormSchema}
      onSubmit={handleSubmit}
    />
  );
};
```

### Menu Factory

```typescript
import { MenuFactory } from '@spectra-render/factories/menu';

const MyMenu = () => {
  return (
    <MenuFactory
      config={menuConfig}
      onNavigate={handleNavigation}
    />
  );
};
```

## Features

- 🏭 **Form Factory** - Dynamic form generation from JSON schemas
- 📋 **Menu Factory** - Dynamic menu generation with navigation
- 🎨 **Material-UI Integration** - Built-in MUI components
- 🔧 **Configurable** - Highly customizable factories
- 📝 **TypeScript** - Full TypeScript support
- 🧪 **Tested** - Comprehensive test suite

## API Reference

Documentation coming soon.

## License

Proprietary - All rights reserved. See [LICENSE](../../LICENSE) for details. 