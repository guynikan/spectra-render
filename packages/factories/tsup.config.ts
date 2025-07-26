import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'form/index': 'src/form/index.ts',
    'menu/index': 'src/menu/index.ts',
    'shared/index': 'src/shared/index.ts',
    'provider/index': 'src/provider/index.ts',
  },
  format: ['cjs', 'esm'],
  dts: false, // Temporarily disabled - will re-enable after migration
  splitting: false,
  sourcemap: true,
  clean: true,
  external: [
    'react', 
    'react-dom',
    'react-hook-form'
  ],
  treeshake: true,
  minify: process.env.NODE_ENV === 'production',
}); 