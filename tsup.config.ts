import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts', 'src/manager.ts', 'src/preview.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  target: 'es2020',
  platform: 'browser',
  external: ['react', 'react-dom', 'storybook', /^storybook\//, '@storybook/icons'],
});
