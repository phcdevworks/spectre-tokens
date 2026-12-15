import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  dts: true,
  format: ['esm', 'cjs'],
  sourcemap: false,
  clean: true,
  splitting: false,
  target: 'es2020',
  outDir: 'dist',
  minify: false
});
