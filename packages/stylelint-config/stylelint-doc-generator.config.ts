import { defineConfig } from 'stylelint-doc-generator';

export default defineConfig({
  plugin: 'src/_plugin.ts',
  ruleDocsPath: 'docs/rules/{name}.md',
  presets: [{ title: 'base', emoji: '✅', config: { extends: './src/base.ts' } }],
});
