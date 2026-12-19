import type { OxfmtConfig } from 'oxfmt';

// the source, not the build: changesets formats changelogs before anything is built
import { defineConfig } from './packages/oxfmt-config/src/config.ts';

// a declaration cannot name the type oxfmt-config infers
const config: OxfmtConfig = defineConfig({
  ignorePatterns: [
    '**/dist',
    '**/oxfmt-config/tests/fixtures',
    '**/prettier-config/tests',
    'tests/eslint-config/*/fixtures',
    '**/CHANGELOG.md',
  ],
});

export default config;
