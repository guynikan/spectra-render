# @spectra-render/api-integration

API integration hooks and services for Spectra Render. Built with React Query and TypeScript.

## Installation

```bash
npm install @spectra-render/api-integration
```

## Usage

```typescript
import { useApiIntegration } from '@spectra-render/api-integration';

const MyComponent = () => {
  const { data, loading, error } = useApiIntegration({
    endpoint: '/api/data',
    method: 'GET'
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return <div>{JSON.stringify(data)}</div>;
};
```

## Features

- 🔌 **API Integration** - Seamless API integration hooks
- ⚡ **React Query** - Built on top of TanStack React Query
- 🛡️ **Type Safety** - Full TypeScript support with Zod validation
- 🎯 **Error Handling** - Comprehensive error handling
- 📊 **Caching** - Intelligent caching strategies
- 🔄 **Real-time** - Support for real-time data updates

## API Reference

Documentation coming soon.

## License

Proprietary - All rights reserved. See [LICENSE](../../LICENSE) for details. 