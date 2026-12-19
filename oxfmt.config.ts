// the source, not the build: changesets formats changelogs before anything is built
import { defineConfig } from './packages/oxfmt-config/src/config.ts';

export default defineConfig({
  ignorePatterns: [
    '**/dist',
    '**/oxfmt-config/tests/fixtures',
    '**/prettier-config/tests',
    'tests/eslint-config/*/fixtures',
    '**/CHANGELOG.md',
  ],
});
