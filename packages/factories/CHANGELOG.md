# @spectra-render/factories

## 2.0.0

### Major Changes

- 33c17ae: # 🔥 Major Architecture Improvements - Form & Menu Systems

  This release introduces significant improvements to the core architecture of both Form and Menu systems, with better TypeScript support, enhanced MUI integration, and new component capabilities.

  ## 🚨 Breaking Changes

  ### Form Schema Architecture

  - **BREAKING**: Complete restructure of `form-schema.json` with new component hierarchy
  - **BREAKING**: FormField is now a wrapper component instead of direct field implementation
  - **BREAKING**: New required nested structure for form fields: `FormField` > `properties.InputField` > actual component
  - **BREAKING**: Changed component props structure with dedicated MUI prop definitions

  ### Component Registry Changes

  - **BREAKING**: `ComponentConfig` now requires `component` property alongside existing `render` function
  - **BREAKING**: FormField type changed from `'field-wrapper'` to `'container'`

  ## ✨ New Features

  ### Enhanced MUI Integration

  - **NEW**: Comprehensive MUI component prop definitions for all field types
  - **NEW**: Dedicated prop schemas for TextField, Select, Checkbox, DatePicker, Autocomplete
  - **NEW**: Full MUI Grid system integration with breakpoint support
  - **NEW**: Typography component props with variant and styling support

  ### Menu System Enhancements

  - **NEW**: Added `horizontal-menu` variant for horizontal navigation layouts
  - **NEW**: Enhanced `active` property supports both boolean and conditional expressions
  - **NEW**: Better menu item state management

  ### Component System Improvements

  - **NEW**: Improved slot rendering with better context integration
  - **NEW**: Enhanced component renderer with optimized prop handling
  - **NEW**: Better error boundaries and fallback mechanisms

  ## 🔧 Migration Guide

  ### Updating Form Schemas

  ```diff
  // OLD Structure
  {
    "fieldName": {
      "type": "string",
      "x-component": "InputText",
      "x-ui": { "grid": { "md": 6, "xs": 12 } }
    }
  }

  // NEW Structure
  {
    "fieldName": {
      "type": "object",
      "x-component": "FormField",
      "x-component-props": { "md": 6, "xs": 12 },
      "properties": {
        "InputField": {
          "type": "string",
          "x-component": "InputText"
        }
      }
    }
  }
  ```

  ### Updating Component Registration

  ```diff
  // OLD Registration
  const components = {
    MyComponent: createComponentConfig({
      component: MyComponent,
      type: 'field'
    })
  };

  // NEW Registration (no changes needed - backwards compatible)
  const components = {
    MyComponent: createComponentConfig({
      component: MyComponent,
      type: 'field'
    })
  };
  ```

  ### Menu Horizontal Layout

  ```diff
  // NEW Horizontal Menu Option
  {
    "x-component": "Menu",
    "x-component-props": {
  -   "variant": "sideMenu"
  +   "variant": "horizontal-menu"
    }
  }
  ```

  ## 🎯 Why These Changes?

  1. **Better TypeScript Support**: Full type safety for MUI components
  2. **Improved Developer Experience**: Clearer component hierarchy and IntelliSense
  3. **Enhanced Flexibility**: More granular control over component props and styling
  4. **Performance Optimizations**: Better component rendering and slot management
  5. **Future-Proofing**: Cleaner architecture for upcoming features

  ## 📦 Compatibility

  - React 17+ required
  - MUI v5.15.15+ recommended
  - react-hook-form 7+ required

  This is a major release due to schema changes, but the component registration API remains largely backwards compatible.

## 1.0.0

### Major Changes

- 0dafa1e: # 🎉 Spectra Render v1.0.0 - First Stable Release

  We're excited to announce the **first stable release** of Spectra Render Factories, a powerful, extensible rendering system for React applications. This release marks a major milestone in our journey to provide developers with a flexible, type-safe, and UI-agnostic solution for server-driven UI development following [established server-driven UI patterns](https://joakimkemeny.com/writing/2023-10-18-server-driven-ui-intro/).

  ## 🚀 What is Spectra Render Factories?

  Spectra Render Factories is a comprehensive system that enables developers to:

  - **Build server-driven UIs** from JSON schemas with full validation
  - **Generate dynamic forms and menus** with conditional logic
  - **Extend functionality** through a powerful middleware system
  - **Integrate with any UI library** (Material-UI, Ant Design, custom components)
  - **Debug visually** with comprehensive dev tools

  ## 📦 Package Overview

  ### 🎨 `@vntrx/spectra-render-factories`

  _Complete dynamic rendering system_

  - **FormFactory**: Complete form rendering with react-hook-form integration
  - **MenuFactory**: Dynamic menu generation from JSON schemas
  - **SpectraProvider**: Hierarchical context with configuration merging
  - **Component Registry**: Dynamic component registration and resolution
  - **Middleware System**: Extensible prop transformation pipeline
  - **Reaction System**: Both imperative and declarative event handling
  - **Debug Tools**: Visual debugging panel with JSON tree visualization
  - **UI-Agnostic Design**: Works with any UI library

  ## ✨ Key Features

  ### 🛡️ Type Safety First

  - **Full TypeScript support** with comprehensive type definitions
  - **Schema validation** using JSON Schema with custom extensions
  - **IntelliSense support** for better developer experience

  ### 🎯 UI-Agnostic Design

  - **Bring your own components** - works with any UI library
  - **Flexible rendering system** with customizable renderers
  - **Separation of concerns** between logic and presentation

  ### 🔧 Extensible Architecture

  - **Middleware pipeline** for custom business logic
  - **Component registry** for dynamic component loading
  - **Reaction system** for complex interactions
  - **Plugin architecture** ready for future extensions

  ### 🧩 Middleware System

  Transform props and add business logic through a powerful middleware pipeline:

  - `withCpfValidation`: Brazilian CPF validation
  - `withPhoneValidation`: Phone number formatting
  - `withRules`: JEXL-based conditional logic engine
  - `withOptions`: Dynamic options transformation
  - `withDateRulesToProps`: Date field enhancements

  ### ⚡ Reaction System

  Respond to form changes with both imperative and declarative reactions:

  ```typescript
  // Declarative (in schema)
  'x-reactions': {
    disabled: '$form.status === "locked"',
    visible: '$form.userRole === "admin"',
    value: '$form.firstName + " " + $form.lastName'
  }

  // Imperative (register globally)
  import { registerReaction } from '@vntrx/spectra-render-factories';

  registerReaction('updateTotal', ({ formValues }) => {
    const total = formValues.items?.reduce((sum, item) => sum + item.price, 0);
    return { total };
  });
  ```

  ### 🐛 Debug System

  Comprehensive debugging tools for development:

  ```typescript
  <SpectraProvider components={components} debug={{ enabled: true }}>
    <FormFactory schema={schema} />
  </SpectraProvider>
  ```

  - **Visual Debug Panel**: Real-time state inspection
  - **Middleware Logging**: Pipeline execution tracing
  - **JSON Tree Viewer**: Schema and data visualization
  - **Performance Metrics**: Rendering performance analysis

  ### 🔄 Dynamic Form Generation

  Create complex forms with validation, conditional logic, and real-time reactions:

  ```typescript
  const dynamicFormSchema = {
    type: "object",
    properties: {
      userType: {
        type: "string",
        "x-component": "InputSelect",
        "x-ui": { label: "User Type" },
        "x-component-props": {
          options: [
            { value: "individual", label: "Individual" },
            { value: "company", label: "Company" },
          ],
        },
      },
      companyName: {
        type: "string",
        "x-component": "InputText",
        "x-ui": { label: "Company Name" },
        "x-rules": {
          required: '$form.userType === "company"',
          visible: '$form.userType === "company"',
        },
      },
    },
  };
  ```

  ## 🛠️ Technical Specifications

  ### Performance Optimized

  - **Tree-shaking support** with ESM/CJS dual exports
  - **Memoization** and conditional rendering
  - **Optimized builds** with minimal bundle size

  ### Developer Experience

  - **Hot reload support** in development
  - **Comprehensive error messages** with helpful suggestions
  - **Visual debugging tools** for complex schemas
  - **Rich TypeScript support** with full IntelliSense

  ### Production Ready

  - **Comprehensive testing** with high code coverage
  - **Memory leak prevention** with proper cleanup
  - **Error boundaries** for graceful failure handling
  - **Accessibility support** with ARIA attributes

  ## 📋 Migration and Getting Started

  ### Installation

  ```bash
  # Install the package with react-hook-form (required dependency)
  npm install @vntrx/spectra-render-factories react-hook-form

  # Additional peer dependencies
  npm install react react-dom
  ```

  ### Basic Usage

  ```typescript
  import {
    SpectraProvider,
    FormFactory,
    createComponentConfig,
  } from "@vntrx/spectra-render-factories";
  import { useForm } from "react-hook-form";
  import { TextField } from "@mui/material";

  // 1. Create component configs using createComponentConfig (required)
  const components = {
    InputText: createComponentConfig({
      component: TextField,
      type: "field",
      displayName: "InputText",
      defaultProps: { variant: "outlined", fullWidth: true },
    }),
  };

  // 2. Create your form schema
  const formSchema = {
    type: "object",
    properties: {
      firstName: {
        type: "string",
        "x-component": "InputText",
        "x-ui": {
          label: "First Name",
          order: 1,
        },
        "x-rules": {
          required: true,
        },
      },
    },
  };

  // 3. Use in your app
  function MyApp() {
    const formContext = useForm({
      defaultValues: {
        firstName: "",
      },
    });

    const handleSubmit = (data: any) => {
      console.log("Form submitted:", data);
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
  import {
    TextField,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
  } from "@mui/material";
  import { createComponentConfig } from "@vntrx/spectra-render-factories";

  const muiComponents = {
    InputText: createComponentConfig({
      component: TextField,
      type: "field",
      displayName: "InputText",
      defaultProps: { variant: "outlined", fullWidth: true },
    }),

    InputSelect: createComponentConfig({
      component: ({ options, value, onChange, label, ...props }) => (
        <FormControl fullWidth variant="outlined">
          <InputLabel>{label}</InputLabel>
          <Select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            label={label}
            {...props}
          >
            {options?.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      ),
      type: "field",
      displayName: "InputSelect",
    }),
  };
  ```

  **Custom Components:**

  ```typescript
  import { createComponentConfig } from "@vntrx/spectra-render-factories";

  const customComponents = {
    MyInput: createComponentConfig({
      component: ({ value, onChange, label, ...props }) => (
        <div className="custom-input">
          <label>{label}</label>
          <input
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            {...props}
          />
        </div>
      ),
      type: "field",
      displayName: "MyInput",
    }),
  };
  ```

  ## 🎯 Use Cases

  ### Dynamic Forms

  - **Survey builders** with conditional logic
  - **Configuration panels** for complex applications
  - **Multi-step wizards** with validation
  - **User registration** with custom fields

  ### Menu Systems

  - **Navigation menus** with role-based visibility
  - **Context menus** with dynamic actions
  - **Sidebar navigation** with nested structures
  - **Toolbar buttons** with conditional states

  ### Admin Panels

  - **CRUD interfaces** generated from schemas
  - **Settings pages** with grouped configurations
  - **Dashboard widgets** with dynamic layouts
  - **Data entry forms** with validation rules

  ***

## Coming Soon

Initial release coming with v1.0.0.
