import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['**/config.spec.ts'],
    // both share one snapshot file, so a difference between them fails
    projects: [
      {
        extends: true,
        test: {
          name: 'tsgolint',
          env: { OXLINT_TSGOLINT_PATH: 'node_modules/.bin/tsgolint' },
        },
      },
      {
        extends: true,
        test: {
          name: 'tsrs',
          env: { OXLINT_TSGOLINT_PATH: 'node_modules/.bin/tsrs-lint' },
        },
      },
    ],
  },
});
