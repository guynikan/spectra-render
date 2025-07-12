import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: false, // Temporarily disabled - will re-enable after migration
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', '@tanstack/react-query'],
  treeshake: true,
  minify: process.env.NODE_ENV === 'production',
}); 