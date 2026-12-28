import stylelint from 'stylelint';
import { describe, expect, it } from 'vitest';

import plugins from '../src/_plugin.js';

interface LintResult {
  output: string | undefined;
  lines: Array<number> | undefined;
}

async function lint(rule: string, code: string, fix = false): Promise<LintResult> {
  const { code: output, results } = await stylelint.lint({
    code,
    fix,
    config: {
      plugins,
      customSyntax: 'postcss-scss',
      // The second rule reports on the nodes that a fix adds.
      rules: {
        [`@marcalexiei/${rule}`]: true,
        'at-rule-empty-line-before': fix ? 'always' : null,
      },
    },
  });
  return { output, lines: results[0]?.warnings.map(({ line }) => line) };
}

describe('motion-no-preference', () => {
  it('reports motion outside of the media query', async () => {
    const { lines } = await lint(
      'motion-no-preference',
      `a { transition: color 1s; }
b { animation-name: spin; }
c { transition: none; }
@keyframes spin { to { animation-timing-function: linear; } }
@media (prefers-reduced-motion: no-preference) { d { transition: color 1s; } }
e { @media (prefers-reduced-motion: no-preference) { transition: color 1s; } }
@media (prefers-reduced-motion: reduce) { f { transition: color 1s; } }`,
    );

    expect(lines).toStrictEqual([1, 2, 7]);
  });

  it('ignores case, and comments after a value', async () => {
    const { lines } = await lint(
      'motion-no-preference',
      `a { TRANSITION: color 1s; }
b { transition: NONE; animation: none /* why */; }
@KEYFRAMES spin { to { animation-timing-function: linear; } }
@MEDIA (Prefers-Reduced-Motion: No-Preference) { d { transition: color 1s; } }`,
    );

    expect(lines).toStrictEqual([1]);
  });

  it('moves motion into one media query', async () => {
    const { output } = await lint(
      'motion-no-preference',
      `a {
  transition: color 1s;
  animation: spin 1s;
  color: red;

  b {
    color: blue;
  }
}`,
      true,
    );

    expect(output?.replaceAll(/\s+/g, ' ')).toBe(
      'a { color: red; @media (prefers-reduced-motion: no-preference) { transition: color 1s; animation: spin 1s; } b { color: blue; } }',
    );
  });
});

describe('theme-no-missing-property', () => {
  it('compares the themes', async () => {
    const { lines } = await lint(
      'theme-no-missing-property',
      `:root { --shared: 0; }
[data-theme="dark"] { --bg: #000; --shared: 1; }
[data-theme="light"] { --bg: #fff;
--text: #000; }`,
    );

    expect(lines).toStrictEqual([4]);
  });

  it('compares a single theme with `:root`', async () => {
    const { lines } = await lint(
      'theme-no-missing-property',
      `:root { --bg: #fff; --only-default: 0; }
[data-theme='dark']:root { --bg: #000;
--text: #fff; }`,
    );

    expect(lines).toStrictEqual([3]);
  });
});
