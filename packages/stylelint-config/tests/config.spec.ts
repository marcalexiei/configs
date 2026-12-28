import stylelint from 'stylelint';
import type { Config } from 'stylelint';
import { describe, expect, it } from 'vitest';

import baseConfig from '../src/base.js';
import scssConfig from '../src/scss.js';

async function getReportedRules(config: Config, code: string): Promise<Array<string>> {
  const { results } = await stylelint.lint({ code, config });
  const [result] = results;
  expect(result?.invalidOptionWarnings).toStrictEqual([]);
  return (result?.warnings ?? []).map(({ rule }) => rule);
}

describe.each([
  ['base', baseConfig],
  ['scss', scssConfig],
])('%s', (_name, config) => {
  it('accepts valid code', async () => {
    const code = `:root {
  --text: #1c1e21;
}

.card {
  color: var(--text);
  fill: currentcolor;

  @media (prefers-reduced-motion: no-preference) {
    transition: color 300ms;
  }
}
`;
    await expect(getReportedRules(config, code)).resolves.toStrictEqual([]);
  });

  it.each([
    ['@marcalexiei/motion-no-preference', 'a { transition: color 300ms; }'],
    ['@marcalexiei/theme-no-missing-property', "[data-theme='dark'] { --b: 0; }"],
    ['value-type-custom-property-required-list', 'a { color: black; }'],
    ['declaration-property-value-disallowed-list', 'a { transition: all 300ms; }'],
    ['no-unknown-custom-properties', 'a { top: var(--missing); }'],
    ['declaration-no-important', 'a { top: 0 !important; }'],
    ['font-weight-notation', 'a { font-weight: bold; }'],
    ['selector-max-id', '#a { top: 0; }'],
    ['color-no-invalid-hex', 'a { --b: #ggg; }'],
    ['order/order', 'a { top: 0; --b: 0; }'],
    ['order/properties-order', 'a { color: inherit; display: block; }'],
    ['no-unknown-custom-media', '@media (--missing) { a { top: 0; } }'],
  ])('reports %s', async (rule, code) => {
    await expect(getReportedRules(config, code)).resolves.toContain(rule);
  });

  it.each([
    ['needless', '/* stylelint-disable-next-line selector-max-id -- why */\na { top: 0; }'],
    ['undescribed', '/* stylelint-disable-next-line selector-max-id */\n#a { top: 0; }'],
    ['unscoped', '/* stylelint-disable-next-line -- why */\n#a { top: 0; }'],
  ])('reports %s disables', async (_kind, code) => {
    await expect(getReportedRules(config, code)).resolves.toContainEqual(
      expect.stringMatching(/^--report-/),
    );
  });
});

describe('scss only', () => {
  it.each([
    ['at-rule-disallowed-list', "@import 'a';"],
    ['scss/at-use-no-unnamespaced', "@use 'a' as *;"],
    ['order/order', 'a { top: 0; @include b; }'],
    ['scss/dollar-variable-first-in-block', 'a { top: 0; $b: 1px; }'],
    ['scss/comment-no-loud', '/* loud */'],
    ['scss/no-unused-private-members', '$-unused: 1px;'],
    ['scss/property-no-unknown', 'a { colr: 1px; }'],
    ['scss/selector-no-redundant-nesting-selector', 'a { & b { top: 0; } }'],
    ['scss/selector-no-union-class-name', '.a { &-b { top: 0; } }'],
  ])('reports %s', async (rule, code) => {
    await expect(getReportedRules(scssConfig, code)).resolves.toContain(rule);
  });

  it('leaves the variables of a loop in place', async () => {
    const code = '@while $i < 3 { a { top: 0; } $i: $i + 1; }';
    const reported = await getReportedRules(scssConfig, code);
    expect(reported).not.toContain('order/order');
    expect(reported).not.toContain('scss/dollar-variable-first-in-block');
  });

  it('keeps `src` next to the family in `@font-face`', async () => {
    const code = "@font-face { font-family: X; src: url('x.woff2'); font-weight: 700; }";
    await expect(getReportedRules(scssConfig, code)).resolves.not.toContain(
      'order/properties-order',
    );
  });
});
