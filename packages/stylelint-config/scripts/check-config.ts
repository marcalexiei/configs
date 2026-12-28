import { createRequire } from 'node:module';
import process from 'node:process';

import stylelint from 'stylelint';
import type { Config } from 'stylelint';

import ownPlugins from '../src/_plugin.ts';
import baseConfig from '../src/base.ts';
import scssConfig from '../src/scss.ts';

/** Rules that do nothing without project-specific options: a config may leave them unset */
const NEEDS_OPTIONS = [
  'at-rule-allowed-list',
  'at-rule-disallowed-list',
  'at-rule-property-required-list',
  'comment-pattern',
  'comment-word-disallowed-list',
  'declaration-property-custom-property-allowed-list',
  'declaration-property-max-values',
  'declaration-property-unit-allowed-list',
  'declaration-property-unit-disallowed-list',
  'declaration-property-value-allowed-list',
  'function-allowed-list',
  'function-disallowed-list',
  'function-url-scheme-disallowed-list',
  'media-feature-name-allowed-list',
  'media-feature-name-disallowed-list',
  'media-feature-name-unit-allowed-list',
  'media-feature-name-value-allowed-list',
  'property-allowed-list',
  'property-disallowed-list',
  'rule-nesting-at-rule-required-list',
  'rule-selector-property-disallowed-list',
  'selector-attribute-name-disallowed-list',
  'selector-attribute-operator-allowed-list',
  'selector-attribute-operator-disallowed-list',
  'selector-combinator-allowed-list',
  'selector-combinator-disallowed-list',
  'selector-disallowed-list',
  'selector-nested-pattern',
  'selector-pseudo-class-allowed-list',
  'selector-pseudo-class-disallowed-list',
  'selector-pseudo-element-allowed-list',
  'selector-pseudo-element-disallowed-list',
  'unit-allowed-list',
  'unit-disallowed-list',
  'scss/at-import-partial-extension-allowed-list',
  'scss/at-import-partial-extension-disallowed-list',
  'scss/function-disallowed-list',
];

const require = createRequire(import.meta.url);

// the plugins ship no types
interface PluginModule {
  default: Array<{ ruleName: string }>;
}
const orderPlugin = require('stylelint-order') as PluginModule;
const scssPlugin = require('stylelint-scss') as PluginModule;

const baseRules = [
  ...Object.keys(stylelint.rules),
  ...orderPlugin.default.map(({ ruleName }) => ruleName),
  ...(ownPlugins as PluginModule['default']).map(({ ruleName }) => ruleName),
];
const scssRules = [...baseRules, ...scssPlugin.default.map(({ ruleName }) => ruleName)];

function report(message: string, rules: Array<string>): void {
  if (rules.length > 0) {
    console.error('❌', message, rules.join(', '));
    process.exitCode = 1;
  }
}

function checkConfig(name: string, config: Config, knownRules: Array<string>): void {
  const rules = Object.keys(config.rules ?? {});

  report(
    `config "${name}" missing rules:`,
    knownRules.filter((rule) => !rules.includes(rule) && !NEEDS_OPTIONS.includes(rule)),
  );
  report(
    `config "${name}" sets unknown rules:`,
    rules.filter((rule) => !knownRules.includes(rule)),
  );
}

checkConfig('base', baseConfig, baseRules);
checkConfig('scss', scssConfig, scssRules);
report(
  'NEEDS_OPTIONS lists unknown rules:',
  NEEDS_OPTIONS.filter((rule) => !scssRules.includes(rule)),
);

if (!process.exitCode) {
  console.log('✅ all rules set');
}
