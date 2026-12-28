import stylelintPlugin from 'eslint-plugin-stylelint-plugin';
import { defineConfig } from 'oxlint';
import type { OxlintConfig } from 'oxlint';

// the source, not the build, so linting works before anything is built
import { baseConfig, disableMaxStatementsConfig } from './packages/oxlint-config/src/base.ts';
import { nodeConfig } from './packages/oxlint-config/src/node.ts';
import { typescriptConfig } from './packages/oxlint-config/src/typescript.ts';
import { vitestConfig } from './packages/oxlint-config/src/vitest.ts';

// the spread configs carry types oxlint does not export, which a declaration cannot name
export default defineConfig<OxlintConfig>({
  extends: [baseConfig, typescriptConfig, nodeConfig],
  env: {
    node: true,
  },
  options: {
    typeCheck: true,
  },
  // the playground lints itself with its own config
  ignorePatterns: [
    'tests/playground/**',
    'tests/eslint-config/*/fixtures/**',
    'packages/oxfmt-config/tests/fixtures/**',
    'packages/prettier-config/tests/**',
  ],
  overrides: [
    {
      // one rule per entry, so the config files are long by design
      files: ['packages/{eslint,oxlint}-config/src/**'],
      ...disableMaxStatementsConfig,
    },
    {
      // one property per line, so the list is long by design
      files: ['packages/stylelint-config/src/_property-groups.ts'],
      rules: { 'max-lines': 'off' },
    },
    {
      files: ['packages/stylelint-config/src/rules/**'],
      jsPlugins: ['eslint-plugin-stylelint-plugin'],
      rules: { ...stylelintPlugin.configs.recommended.rules },
    },
    {
      // CLI scripts report through the console
      files: ['packages/{eslint,oxlint,stylelint}-config/scripts/**'],
      rules: { 'no-console': 'off' },
    },
    {
      // node:test runs the promises its functions return
      files: ['**/*.spec.js'],
      rules: {
        'typescript/no-floating-promises': [
          'error',
          {
            allowForKnownSafeCalls: [
              { from: 'package', package: 'node:test', name: ['describe', 'it'] },
            ],
          },
        ],
      },
    },
    {
      files: ['**/*.{spec,test}.{ts,tsx}'],
      ...vitestConfig,
    },
  ],
});
