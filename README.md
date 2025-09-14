# Spectra Render Factories

<div align="center">

🚀 **A powerful, extensible rendering system for React applications**

*Build dynamic forms and menus with type-safe JSON schemas using [server-driven UI patterns](https://joakimkemeny.com/writing/2023-10-18-server-driven-ui-intro/)*

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-Proprietary-red.svg)](./LICENSE)

</div>

---

## 🌟 What is Spectra Render Factories?

Spectra Render Factories is a comprehensive system that enables developers to create **server-driven UIs** with unparalleled flexibility and type safety. Built from the ground up with React and TypeScript, it provides a complete solution for rendering forms and menus from JSON schemas following [server-driven UI patterns](https://joakimkemeny.com/writing/2023-10-18-server-driven-ui-intro/).

### 🎯 Key Benefits

- **🛡️ Type-Safe**: Full TypeScript support with comprehensive type definitions
- **🎨 UI-Agnostic**: Works with any UI library (Material-UI, Ant Design, custom components)
- **🔧 Extensible**: Plugin architecture with middleware and reaction systems
- **⚡ Performance**: Optimized with memoization and tree-shaking support
- **🧪 Developer-Friendly**: Rich debugging tools and comprehensive error messages

---

## 🏗️ Architecture Overview

Spectra Render follows a hierarchical architecture with Provider-Registry-Factory pattern:

```mermaid
graph TB
    subgraph "Spectra Render Factories Architecture"
        subgraph "Entry Points"
            FF[FormFactory]
            MF[MenuFactory]
        end
        
        subgraph "Provider System"
            SP[SpectraProvider]
            SC[SpectraContext]
            SH[useSpectra Hook]
        end
        
        subgraph "Registry Systems"
            CR[Component Registry]
            RR[Renderer Registry]
            MR[Middleware Registry]
            ReR[Reaction Registry]
        end
        
        subgraph "Rendering Pipeline"
            FS[FormSetup]
            MS[MenuSetup]
            RO[RendererOrchestrator]
        end
        
        subgraph "Middleware Pipeline"
            CPF[withCpfValidation]
            RULES[withRules]
            OPTS[withOptions]
            DATE[withDateRulesToProps]
        end
        
        subgraph "Debug System"
            DC[DebugContext]
            DP[DebugPanel]
            DB[DebugButton]
        end
        
        subgraph "External Integration"
            RHF[React Hook Form]
            JEXL[JEXL Engine]
            UI[Any UI Library]
        end
    end
    
    %% Flow connections
    FF --> SP
    MF --> SP
    SP --> SC
    SC --> SH
    
    FF --> FS
    MF --> MS
    
    FS --> RO
    MS --> RO
    
    RO --> CR
    RO --> RR
    
    FF --> RHF
    RULES --> JEXL
    CR -.-> UI
    
    %% Styling
    classDef factory fill:#e1f5fe
    classDef provider fill:#f3e5f5
    classDef registry fill:#e8f5e8
    classDef middleware fill:#fff3e0
    classDef debug fill:#f1f8e9
    classDef external fill:#f5f5f5
    
    class FF,MF factory
    class SP,SC,SH provider
    class CR,RR,MR,ReR registry
    class CPF,RULES,OPTS,DATE middleware
    class DC,DP,DB debug
    class RHF,JEXL,UI external
```

---

## 📦 Package Contents

### 🎨 `@vntrx/spectra-render-factories`
*Complete dynamic rendering system*

- **FormFactory**: Complete form rendering with react-hook-form integration
- **MenuFactory**: Dynamic menu generation from JSON schemas
- **SpectraProvider**: Hierarchical context with configuration merging
- **Component Registry**: Dynamic component registration and resolution
- **Modular Rendering**: Clean separation with FormSetup/MenuSetup and RendererOrchestrator
- **Component Resolution**: Dedicated resolvers for components, renderers, and specs
- **Middleware System**: Extensible prop transformation pipeline
- **Reaction System**: Both imperative and declarative event handling
- **Debug Tools**: Visual debugging panel with JSON tree visualization
- **UI-Agnostic Design**: Works with any UI library

---

## 🚀 Quick Start

### Installation

```bash
# Install the package with react-hook-form (required dependency)
npm install @vntrx/spectra-render-factories react-hook-form

# Additional peer dependencies
npm install react react-dom
```

### Basic Usage

```typescript
import { SpectraProvider, FormFactory, createRenderSpec } from '@vntrx/spectra-render-factories';
import { useForm } from 'react-hook-form';
import { TextField } from '@mui/material';

// 1. Create component specs using createRenderSpec (required)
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
  const formContext = useForm({
    defaultValues: {
      firstName: ''
    }
  });

  const handleSubmit = (data: any) => {
    console.log('Form submitted:', data);
  };

  return (
    <SpectraProvider components={components}>
      <FormFactory 
        schema={formSchema}
        formContext={formContext}
        onSubmit={handleSubmit}
      />
    </SpectraProvider>
  );
}
```

### UI Library Integration Examples

**Material-UI Integration:**
```typescript
import { TextField, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import { createRenderSpec } from '@vntrx/spectra-render-factories';

const muiComponents = {
  InputText: createRenderSpec({
    component: TextField,
    type: 'field',
    displayName: 'InputText',
    defaultProps: { variant: 'outlined', fullWidth: true }
  }),
  
  InputSelect: createRenderSpec({
    component: ({ options, value, onChange, label, ...props }) => (
      <FormControl fullWidth variant="outlined">
        <InputLabel>{label}</InputLabel>
        <Select value={value} onChange={(e) => onChange(e.target.value)} label={label} {...props}>
          {options?.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    ),
    type: 'field',
    displayName: 'InputSelect'
  })
};
```

**Ant Design Integration:**
```typescript
import { Input, Select } from 'antd';
import { createRenderSpec } from '@vntrx/spectra-render-factories';

const antdComponents = {
  InputText: createRenderSpec({
    component: Input,
    type: 'field',
    displayName: 'InputText'
  }),
  
  InputSelect: createRenderSpec({
    component: Select,
    type: 'field',
    displayName: 'InputSelect'
  })
};
```

**Custom Components:**
```typescript
import { createRenderSpec } from '@vntrx/spectra-render-factories';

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

## ✨ Key Features

### 🔄 Dynamic Form Generation
Create complex forms with validation, conditional logic, and real-time reactions:

```typescript
const dynamicFormSchema = {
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

### 🧩 Middleware System
Transform props and add business logic through a powerful middleware pipeline:

```typescript
// Built-in middlewares
- withCpfValidation: Brazilian CPF validation
- withPhoneValidation: Phone number formatting  
- withRules: JEXL-based conditional logic
- withOptions: Dynamic option transformation
- withDateRulesToProps: Date field enhancements

// All middlewares are applied automatically in the rendering pipeline
```

### ⚡ Reaction System
Respond to form changes with both imperative and declarative reactions:

```typescript
// Declarative (in schema)
'x-reactions': {
  disabled: '$form.status === "locked"',
  visible: '$form.userRole === "admin"',
  value: '$form.firstName + " " + $form.lastName'
}

// Imperative reactions are handled through form context and useReactions hook
import { useReactions } from '@vntrx/spectra-render-factories';

// Example: Use in a custom component that needs to react to form changes
function CustomTotalDisplay() {
  const { formValues } = useReactions();
  const total = formValues.items?.reduce((sum, item) => sum + item.price, 0) || 0;
  
  return <div>Total: ${total}</div>;
}
```

### 🐛 Debug System
Comprehensive debugging tools for development:

```typescript
<SpectraProvider 
  components={components}
  debug={{ enabled: true }}
>
  <FormFactory schema={schema} />
</SpectraProvider>
```

- **Visual Debug Panel**: Real-time state inspection
- **Middleware Logging**: Pipeline execution tracing  
- **JSON Tree Viewer**: Schema and data visualization
- **Performance Metrics**: Rendering performance analysis

---

## 🎯 Use Cases

### 📝 Dynamic Forms
- **Survey Builders**: Complex forms with conditional branching
- **Configuration Panels**: Settings with interdependent options
- **Multi-Step Wizards**: Guided workflows with validation
- **Data Entry Forms**: Business forms with complex validation rules

### 🧭 Menu Systems  
- **Navigation Menus**: Role-based menu visibility
- **Context Menus**: Dynamic actions based on state
- **Sidebar Navigation**: Hierarchical menu structures
- **Toolbar Actions**: Conditional button availability

### 🏢 Admin Panels
- **CRUD Interfaces**: Generated from API schemas
- **Settings Pages**: Grouped configuration options
- **Dashboard Widgets**: Dynamic component layouts
- **User Management**: Role-based form fields

---

## 🛠️ Development

### Prerequisites
- Node.js 18+
- pnpm 8+

### Setup
```bash
# Clone the repository
git clone https://github.com/vntrx/spectra-render.git
cd spectra-render

# Install dependencies
pnpm install

# Build the package
pnpm build

# Run tests
pnpm test

# Development mode with hot reload
pnpm dev
```

### Available Scripts
```bash
pnpm build          # Build the package
pnpm dev            # Development mode
pnpm test           # Run tests
pnpm lint           # Lint code
pnpm type-check     # TypeScript checking
pnpm clean          # Clean build artifacts

# Changesets (versioning)
pnpm changeset      # Create changeset
pnpm version-packages # Apply versioning
pnpm release        # Build and publish
```

### Architecture
This project uses:
- **pnpm workspaces** for monorepo management
- **Turborepo** for build orchestration and caching
- **Changesets** for versioning and publishing
- **TypeScript** for type safety
- **Vitest** for fast unit testing
- **ESLint + Prettier** for code quality

---

## 📚 Advanced Usage

### Menu Factory
Create dynamic menus from JSON schemas:

```typescript
import { MenuFactory, createRenderSpec } from '@vntrx/spectra-render-factories';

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

const menuSchema = {
  type: 'object',
  properties: {
    mainMenu: {
      'x-component': 'MenuContainer',
      'x-content': {
        items: [
          {
            'x-component': 'MenuLink',
            'x-component-props': { href: '/home' },
            'x-content': { text: 'Home' }
          }
        ]
      }
    }
  }
};

<SpectraProvider components={menuComponents}>
  <MenuFactory schema={menuSchema} />
</SpectraProvider>
```

### Custom Renderers
Create custom rendering logic for different component types:

```typescript
const customRenderers = {
  field: CustomFieldRenderer,
  container: CustomContainerRenderer,
  'field-wrapper': CustomWrapperRenderer
};

<SpectraProvider 
  components={components}
  renderers={customRenderers}
>
  <FormFactory schema={schema} />
</SpectraProvider>
```

### Hierarchical Configuration
Nest providers for different contexts:

```typescript
<SpectraProvider components={globalComponents}>
  <FormFactory schema={mainForm} />
  
  <SpectraProvider components={modalComponents}>
    <FormFactory schema={modalForm} />
  </SpectraProvider>
</SpectraProvider>
```

### External Context Integration
Pass external data and services:

```typescript
const externalContext = {
  user: currentUser,
  api: apiService,
  theme: themeConfig
};

<SpectraProvider 
  components={components}
  externalContext={externalContext}
>
  <FormFactory schema={schema} />
</SpectraProvider>
```

---

## 📄 License

**Proprietary Software** - All rights reserved.

This software is proprietary and confidential. Unauthorized copying, distribution, or use is strictly prohibited without explicit written permission from the copyright holder.

---

## 🚀 Ready to Get Started?

Check out the [examples](./examples) in the repository to see Spectra Render Factories in action!

<div align="center">

*Built with ❤️ by the Spectra Render team*

</div>
