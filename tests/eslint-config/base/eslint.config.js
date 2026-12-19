import base, { disableMaxStatementsConfig } from '@marcalexiei/eslint-config/base';
import { defineConfig } from 'eslint/config';

export default defineConfig(base, {
  files: ['fixtures/no-size-limits/**'],
  ...disableMaxStatementsConfig,
});
