# @vntrx/spectra-render

## 1.0.0

### Major Features

- 🚀 **Initial Release** - Complete dynamic rendering system for React applications
- 🎨 **FormFactory** - Dynamic form generation from JSON schemas with react-hook-form integration
- 🧭 **MenuFactory** - Dynamic menu generation with hierarchical structures
- 🔧 **SpectraProvider** - Hierarchical context provider with configuration merging
- 📦 **Component Registry** - Dynamic component registration and resolution system
- ⚙️ **Middleware Pipeline** - Extensible prop transformation with built-in middlewares:
  - `withCpfValidation` - Brazilian CPF validation
  - `withPhoneValidation` - Phone number formatting
  - `withRules` - JEXL-based conditional logic engine
  - `withOptions` - Dynamic options transformation
  - `withDateRulesToProps` - Date field enhancements
- ⚡ **Reaction System** - Both imperative and declarative event handling
- 🐛 **Debug Tools** - Visual debugging panel with JSON tree visualization
- 🛡️ **TypeScript First** - Full type safety with comprehensive type definitions
- 🎯 **UI-Agnostic** - Works with any UI library (Material-UI, Ant Design, custom components)
- 🔄 **Server-Driven UI** - Following established server-driven UI patterns

### Core Components

- **`SpectraProvider`** - Context provider for configuration
- **`FormFactory`** - Dynamic form renderer
- **`MenuFactory`** - Dynamic menu renderer  
- **`createRenderSpec`** - Function to create component configurations
- **`RendererOrchestrator`** - Unified rendering orchestration system

### Built-in Middlewares

- **`withCpfValidation`** - CPF validation for Brazilian documents
- **`withPhoneValidation`** - Phone number formatting and validation
- **`withRules`** - JEXL-based conditional logic engine
- **`withOptions`** - Dynamic options transformation
- **`withDateRulesToProps`** - Date field rule processing

### Developer Experience

- **Rich debugging tools** with visual panels
- **Hot reload support** in development mode
- **Comprehensive error messages** with helpful suggestions
- **Full IntelliSense support** with TypeScript

---

**Package**: @vntrx/spectra-render  
**License**: Proprietary - All rights reserved  
**Built with**: React 18+, TypeScript 5.3+, react-hook-form 7.52+