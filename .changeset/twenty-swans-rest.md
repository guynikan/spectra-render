---
"@vntrx/spectra-render-factories": major
---

# 🔥 Major Architecture Improvements - Form & Menu Systems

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
