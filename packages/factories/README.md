# @vntrx/spectra-render

🚀 **A powerful, extensible rendering system for React applications**

*Build dynamic forms and menus with type-safe JSON schemas using [server-driven UI patterns](https://joakimkemeny.com/writing/2023-10-18-server-driven-ui-intro/)*

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)](https://reactjs.org/)

---

## 🌟 What is Spectra Render?

Spectra Render is a comprehensive system that enables developers to create **server-driven UIs** with unparalleled flexibility and type safety. Built from the ground up with React and TypeScript, it provides a complete solution for rendering forms and menus from JSON schemas following [established server-driven UI patterns](https://joakimkemeny.com/writing/2023-10-18-server-driven-ui-intro/).

### 🎯 Key Benefits

- **🛡️ Type-Safe**: Full TypeScript support with comprehensive type definitions
- **🎨 UI-Agnostic**: Works with any UI library (Material-UI, Ant Design, custom components)
- **🔧 Extensible**: Plugin architecture with middleware and reaction systems
- **⚡ Performance**: Optimized with memoization and tree-shaking support
- **🧪 Developer-Friendly**: Rich debugging tools and comprehensive error messages

---

## 📦 Features

- **FormFactory**: Complete form rendering with react-hook-form integration
- **MenuFactory**: Dynamic menu generation from JSON schemas
- **SpectraProvider**: Hierarchical context with configuration merging
- **Component Registry**: Dynamic component registration and resolution
- **Middleware System**: Extensible prop transformation pipeline
- **Reaction System**: Both imperative and declarative event handling
- **Debug Tools**: Visual debugging panel with JSON tree visualization
- **UI-Agnostic Design**: Works with any UI library

---

## 🚀 Quick Start

### Installation

```bash
# Install the package with react-hook-form (required dependency)
npm install @vntrx/spectra-render react-hook-form

# Additional peer dependencies
npm install react react-dom
```

### Basic Usage

```typescript
import { SpectraProvider, FormFactory, createRenderSpec } from '@vntrx/spectra-render';
import { useForm } from 'react-hook-form';
import { TextField } from '@mui/material';

// 1. Create component specs using createRenderSpec
const components = {
  InputText: createRenderSpec({
    component: TextField,
    type: 'field',
    displayName: 'InputText',
    defaultProps: { variant: 'outlined', fullWidth: true }
  })
};

// 2. Create your form schema
const formSchema = {
  type: 'object',
  properties: {
    firstName: {
      type: 'string',
      'x-component': 'InputText',
      'x-ui': {
        label: 'First Name',
        order: 1
      },
      'x-rules': {
        required: true
      }
    }
  }
};

// 3. Use in your app
function MyApp() {
  const formContext = useForm();

  return (
    <SpectraProvider components={components}>
      <FormFactory 
        schema={formSchema}
        formContext={formContext}
        onSubmit={(data) => console.log(data)}
      />
    </SpectraProvider>
  );
}
```

---

## ✨ Key Features

### 🔄 Dynamic Form Generation
Create complex forms with validation, conditional logic, and real-time reactions:

```typescript
const formSchema = {
  type: 'object',
  properties: {
    userType: {
      type: 'string',
      'x-component': 'InputSelect',
      'x-ui': { label: 'User Type' },
      'x-component-props': {
        options: [
          { value: 'individual', label: 'Individual' }, 
          { value: 'company', label: 'Company' }
        ]
      }
    },
    companyName: {
      type: 'string',
      'x-component': 'InputText',
      'x-ui': { label: 'Company Name' },
      'x-rules': {
        required: '$form.userType === "company"',
        visible: '$form.userType === "company"'
      }
    }
  }
};
```

### 🧩 Built-in Middlewares
Powerful middleware system for business logic:

- `withCpfValidation`: Brazilian CPF validation
- `withPhoneValidation`: Phone number formatting  
- `withRules`: JEXL-based conditional logic
- `withOptions`: Dynamic option transformation
- `withDateRulesToProps`: Date field enhancements

### ⚡ Reaction System
Respond to form changes with declarative and imperative reactions:

```typescript
// Declarative (in schema)
'x-reactions': {
  disabled: '$form.status === "locked"',
  visible: '$form.userRole === "admin"'
}

// Imperative (register globally)
import { registerReaction } from '@vntrx/spectra-render';

registerReaction('updateTotal', ({ formValues }) => {
  return { total: formValues.items?.reduce((sum, item) => sum + item.price, 0) };
});
```

### 🐛 Debug System
Enable debugging to inspect your forms:

```typescript
<SpectraProvider 
  components={components}
  debug={{ enabled: true }}
>
  <FormFactory schema={schema} />
</SpectraProvider>
```

---

## 🎯 Use Cases

- **📝 Dynamic Forms**: Survey builders, configuration panels, multi-step wizards
- **🧭 Menu Systems**: Navigation menus, context menus, sidebar navigation
- **🏢 Admin Panels**: CRUD interfaces, settings pages, dashboard widgets

---

## 📚 Advanced Usage

### Menu Factory
```typescript
import { MenuFactory, createRenderSpec } from '@vntrx/spectra-render';

const menuComponents = {
  MenuContainer: createRenderSpec({
    component: ({ children }) => <nav className="menu">{children}</nav>,
    type: 'container',
    displayName: 'MenuContainer'
  }),
  
  MenuLink: createRenderSpec({
    component: ({ href, children }) => <a href={href}>{children}</a>,
    type: 'menu-item',
    displayName: 'MenuLink'
  })
};

<SpectraProvider components={menuComponents}>
  <MenuFactory schema={menuSchema} />
</SpectraProvider>
```

### UI Library Integration

**Material-UI:**
```typescript
import { TextField, Select } from '@mui/material';
import { createRenderSpec } from '@vntrx/spectra-render';

const muiComponents = {
  InputText: createRenderSpec({
    component: TextField,
    type: 'field',
    displayName: 'InputText',
    defaultProps: { variant: 'outlined', fullWidth: true }
  })
};
```

**Ant Design:**
```typescript
import { Input } from 'antd';
import { createRenderSpec } from '@vntrx/spectra-render';

const antdComponents = {
  InputText: createRenderSpec({
    component: Input,
    type: 'field',
    displayName: 'InputText'
  })
};
```

**Custom Components:**
```typescript
import { createRenderSpec } from '@vntrx/spectra-render';

const customComponents = {
  MyInput: createRenderSpec({
    component: ({ value, onChange, label, ...props }) => (
      <div className="custom-input">
        <label>{label}</label>
        <input 
          value={value || ''} 
          onChange={(e) => onChange(e.target.value)} 
          {...props} 
        />
      </div>
    ),
    type: 'field',
    displayName: 'MyInput'
  })
};
```

---

## 🛠️ API Reference

### Core Components

- **SpectraProvider**: Context provider for configuration
- **FormFactory**: Dynamic form renderer
- **MenuFactory**: Dynamic menu renderer
- **createRenderSpec**: Function to create component configurations

### Built-in Middlewares

- **`withCpfValidation`**: CPF validation for Brazilian documents
- **`withPhoneValidation`**: Phone number formatting and validation
- **`withRules`**: JEXL-based conditional logic engine
- **`withOptions`**: Dynamic options transformation
- **`withDateRulesToProps`**: Date field rule processing

### Utilities

- **`registerReaction`**: Register global imperative reactions
- **`useSpectra`**: Hook to access Spectra context

---

## 🏗️ Architecture

Spectra Render follows a hierarchical Provider-Registry-Factory pattern:

1. **SpectraProvider** - Context provider that manages component registries, renderers, middleware, and debug configuration
2. **Registry Systems** - Component, renderer, middleware, and reaction registries for dynamic resolution
3. **Factories** - FormFactory and MenuFactory that consume schemas and render components
4. **Rendering Pipeline** - Component renderers that apply middleware and handle reactions

---

## 📄 License

**Proprietary Software** - All rights reserved.

This software is proprietary and confidential. Unauthorized copying, distribution, or use is strictly prohibited without explicit written permission from the copyright holder.

---

*Built with ❤️ by the Spectra Render team*