import { isDeepStrictEqual } from 'node:util';

import { baseConfig as eslintBase } from '@marcalexiei/eslint-config/base';
import { typescriptConfig as eslintTypescript } from '@marcalexiei/eslint-config/typescript';
import { vitestConfig as eslintVitest } from '@marcalexiei/eslint-config/vitest';
import { baseConfig as oxlintBase } from '@marcalexiei/oxlint-config/base';
import { typescriptConfig as oxlintTypescript } from '@marcalexiei/oxlint-config/typescript';
import { vitestConfig as oxlintVitest } from '@marcalexiei/oxlint-config/vitest';
import { describe, expect, it } from 'vitest';

/** Rules that differ on purpose, by ESLint name. Each one needs a reason. */
const INTENTIONAL = new Map([
  // conflicts with consistent-return, which oxlint does not have
  ['unicorn/no-useless-undefined', 'base'],
  // oxlint has no `hexadecimalValue` option to match the formatter
  ['unicorn/number-literal-case', 'base'],
  // https://github.com/vitest-dev/eslint-plugin-vitest/issues/1008
  ['vitest/prefer-describe-function-title', 'vitest'],
]);

type Rules = Record<string, unknown>;

// React is left out: the two configs use different plugins, with different rules
const CONFIGS: Array<{ name: string; eslint: Rules; oxlint: Rules; prefix: string }> = [
  { name: 'base', eslint: { ...eslintBase.rules }, oxlint: { ...oxlintBase.rules }, prefix: '' },
  {
    name: 'typescript',
    eslint: { ...eslintTypescript.rules },
    oxlint: { ...oxlintTypescript.rules },
    // the core rules it turns off differ: ESLint has extension rules that replace them
    prefix: '@typescript-eslint/',
  },
  {
    name: 'vitest',
    eslint: { ...eslintVitest.rules },
    oxlint: { ...oxlintVitest.rules },
    prefix: '',
  },
];

function toEslintName(rule: string): string {
  return rule.replace(/^import\//, 'import-x/').replace(/^typescript\//, '@typescript-eslint/');
}

function toList(setting: unknown): Array<unknown> {
  return Array.isArray(setting) ? setting : [setting];
}

describe.each(CONFIGS)('$name', ({ name, eslint, oxlint, prefix }) => {
  const shared = Object.entries(oxlint)
    .map(([rule, setting]) => ({ rule: toEslintName(rule), setting }))
    .filter(({ rule }) => rule.startsWith(prefix) && rule in eslint);

  const different = shared
    .filter(({ rule, setting }) => !isDeepStrictEqual(toList(setting), toList(eslint[rule])))
    .map(({ rule }) => rule);

  it('shares rules between ESLint and oxlint', () => {
    expect(shared.length).toBeGreaterThan(50);
  });

  it('sets the shared rules the same way', () => {
    expect(different.filter((rule) => !INTENTIONAL.has(rule))).toStrictEqual([]);
  });

  it('lists no exception that is not needed', () => {
    const expected = [...INTENTIONAL].filter(([, config]) => config === name);

    expect(
      expected.map(([rule]) => rule).filter((rule) => !different.includes(rule)),
    ).toStrictEqual([]);
  });
});
