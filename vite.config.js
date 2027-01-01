import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  base: './', // relative paths, so the build works wherever it is hosted
  plugins: [vue()],
  server: { port: 5195, strictPort: true },
});
