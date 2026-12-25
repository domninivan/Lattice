import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input: './openapi.yaml',
  output: {
    path: '../packages/client-core/src/api/gen',
    format: null,
  },
  plugins: [
    '@hey-api/typescript',
    '@hey-api/client-fetch',
    {
      name: '@hey-api/sdk',
      validator: true,
    },
    'zod',
    '@tanstack/react-query',
  ],
});
