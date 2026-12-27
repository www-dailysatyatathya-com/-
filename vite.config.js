import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    allowedHosts: ['.westus3.adcproxy.io'],
  },
});
