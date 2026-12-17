import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, loadEnv, mergeConfig } from 'vite';
import { configDefaults, defineConfig as defineVitestConfig } from 'vitest/config';

import basicSsl from '@vitejs/plugin-basic-ssl';
import react from '@vitejs/plugin-react';

import { getLocalHttpsConfig } from '../../bin/local-https.mjs';

const vitestConfig = defineVitestConfig({
  test: {
    globals: true,
    setupFiles: './src/setupTests.tsx',
    environment: 'jsdom',
    exclude: configDefaults.exclude,
    reporters: ['vitest-sonar-reporter', 'default'],
    outputFile: 'test-report.xml',
    coverage: {
      provider: 'v8',
      reporter: ['lcov'],
      exclude: ['src/models/**'],
      reportOnFailure: true,
    },
    server: {
      deps: {
        inline: ['@pagopa/mui-italia'],
      },
    },
  },
});

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  const { host, https, useBasicSslFallback } = getLocalHttpsConfig({
    command,
    mode,
    host: env.HOST,
  });

  return mergeConfig(vitestConfig, {
    plugins: [react(), ...(useBasicSslFallback ? [basicSsl()] : [])],
    server: {
      host,
      https: https ?? true,
      port: 443,
      strictPort: true,
      open: true,
      proxy: {
        '^/auth/.*': {
          target: 'https://pnpg.uat.selfcare.pagopa.it',
          changeOrigin: true,
        },
        '/mock-mixpanel': {
          bypass: (_: IncomingMessage, res: ServerResponse) => {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/plain');

            // Mixpanel wants that server responds with number 1 for success
            res.end('1');

            // Return false to block vite because we have already handled the response
            return false;
          },
        },
      },
    },
    build: {
      outDir: 'build',
      assetsDir: 'static',
      target: 'ES2020',
      rollupOptions: {
        external: ['**/*.test.tsx', '**/*.test.ts', '**/test-utils.tsx', '**/*.mock.ts'],
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules')) {
              return 'vendor';
            }
          },
        },
      },
    },
    preview: {
      port: 443,
      host,
      https: https ?? true,
    },
    // Exclude the test and the mock folders from being processed by Vite
    exclude: ['**/__test__/**', '**/__mocks__/**'],
    resolve: {
      alias: {
        // formik an yup use lodash and without this, also this library will be into the build
        lodash: 'lodash-es',
      },
    },
  });
});
