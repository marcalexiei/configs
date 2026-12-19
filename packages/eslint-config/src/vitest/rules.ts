import type { Linter } from 'eslint';

/**
 * Following rules are not configured:
 * - https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-restricted-matchers.md
 * - https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-restricted-vi-methods.md
 * - https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/unbound-method.md
 */
export const VITEST_RULES: Linter.RulesRecord = {
  // a test file holds whole suites, and a `describe` body counts as one function
  // https://eslint.org/docs/latest/rules/max-lines
  'max-lines': 'off',

  // https://eslint.org/docs/latest/rules/max-lines-per-function
  'max-lines-per-function': 'off',

  // https://eslint.org/docs/latest/rules/max-statements
  'max-statements': 'off',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/consistent-each-for.md
  'vitest/consistent-each-for': [
    'error',
    { describe: 'each', suite: 'each', it: 'each', test: 'each' },
  ],

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/consistent-test-filename.md
  'vitest/consistent-test-filename': [
    'error',
    {
      pattern: String.raw`.*\.spec\.[tj]sx?$`,
      allTestPattern: String.raw`.*\.(test|spec)\.[tj]sx?$`,
    },
  ],

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/consistent-test-it.md
  'vitest/consistent-test-it': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/consistent-vitest-vi.md
  'vitest/consistent-vitest-vi': ['error', { fn: 'vi' }],

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/expect-expect.md
  'vitest/expect-expect': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/hoisted-apis-on-top.md
  'vitest/hoisted-apis-on-top': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/max-expects.md
  'vitest/max-expects': ['error', { max: 5 }],

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/max-nested-describe.md
  'vitest/max-nested-describe': ['error', { max: 2 }],

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-alias-methods.md
  'vitest/no-alias-methods': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-commented-out-tests.md
  'vitest/no-commented-out-tests': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-conditional-expect.md
  'vitest/no-conditional-expect': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-conditional-in-test.md
  'vitest/no-conditional-in-test': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-conditional-tests.md
  'vitest/no-conditional-tests': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-disabled-tests.md
  'vitest/no-disabled-tests': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-duplicate-hooks.md
  'vitest/no-duplicate-hooks': 'error',

  // warn only: focused tests are useful while developing but should not be committed
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-focused-tests.md
  'vitest/no-focused-tests': 'warn',

  // hooks are how suites set up
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-hooks.md
  'vitest/no-hooks': 'off',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-identical-title.md
  'vitest/no-identical-title': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-import-node-test.md
  'vitest/no-import-node-test': 'error',

  // conflicts with vitest/prefer-importing-vitest-globals
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-importing-vitest-globals.md
  'vitest/no-importing-vitest-globals': 'off',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-interpolation-in-snapshots.md
  'vitest/no-interpolation-in-snapshots': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-large-snapshots.md
  'vitest/no-large-snapshots': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-mocks-import.md
  'vitest/no-mocks-import': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-standalone-expect.md
  'vitest/no-standalone-expect': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-test-prefixes.md
  'vitest/no-test-prefixes': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-test-return-statement.md
  'vitest/no-test-return-statement': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-unneeded-async-expect-function.md
  'vitest/no-unneeded-async-expect-function': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-after-all-blocks.md
  'vitest/padding-around-after-all-blocks': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-after-each-blocks.md
  'vitest/padding-around-after-each-blocks': 'error',

  // reports what the other padding rules already report
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-all.md
  'vitest/padding-around-all': 'off',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-before-all-blocks.md
  'vitest/padding-around-before-all-blocks': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-before-each-blocks.md
  'vitest/padding-around-before-each-blocks': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-describe-blocks.md
  'vitest/padding-around-describe-blocks': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-expect-groups.md
  'vitest/padding-around-expect-groups': 'off',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-test-blocks.md
  'vitest/padding-around-test-blocks': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-called-exactly-once-with.md
  'vitest/prefer-called-exactly-once-with': 'error',

  // prefer-called-times is enabled
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-called-once.md
  'vitest/prefer-called-once': 'off',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-called-times.md
  'vitest/prefer-called-times': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-called-with.md
  'vitest/prefer-called-with': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-comparison-matcher.md
  'vitest/prefer-comparison-matcher': 'error',

  // re-enable once https://github.com/vitest-dev/eslint-plugin-vitest/issues/1008 is fixed
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-describe-function-title.md
  'vitest/prefer-describe-function-title': 'off',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-each.md
  'vitest/prefer-each': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-equality-matcher.md
  'vitest/prefer-equality-matcher': 'error',

  // would ask every test for `expect.assertions(n)`
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-expect-assertions.md
  'vitest/prefer-expect-assertions': 'off',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-expect-resolves.md
  'vitest/prefer-expect-resolves': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-expect-type-of.md
  'vitest/prefer-expect-type-of': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-hooks-in-order.md
  'vitest/prefer-hooks-in-order': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-hooks-on-top.md
  'vitest/prefer-hooks-on-top': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-import-in-mock.md
  'vitest/prefer-import-in-mock': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-importing-vitest-globals.md
  'vitest/prefer-importing-vitest-globals': 'error',

  // titles can start with a function or component name
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-lowercase-title.md
  'vitest/prefer-lowercase-title': 'off',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-mock-promise-shorthand.md
  'vitest/prefer-mock-promise-shorthand': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-mock-return-shorthand.md
  'vitest/prefer-mock-return-shorthand': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-snapshot-hint.md
  'vitest/prefer-snapshot-hint': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-spy-on.md
  'vitest/prefer-spy-on': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-strict-boolean-matchers.md
  'vitest/prefer-strict-boolean-matchers': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-strict-equal.md
  'vitest/prefer-strict-equal': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-be.md
  'vitest/prefer-to-be': 'error',

  // conflicts with prefer-strict-boolean-matchers, the stronger assertion
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-be-falsy.md
  'vitest/prefer-to-be-falsy': 'off',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-be-object.md
  'vitest/prefer-to-be-object': 'error',

  // conflicts with prefer-strict-boolean-matchers, the stronger assertion
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-be-truthy.md
  'vitest/prefer-to-be-truthy': 'off',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-contain.md
  'vitest/prefer-to-contain': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-have-been-called-times.md
  'vitest/prefer-to-have-been-called-times': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-have-length.md
  'vitest/prefer-to-have-length': 'error',

  // suggests the `.todo` that vitest/warn-todo rejects
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-todo.md
  'vitest/prefer-todo': 'off',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-vi-mocked.md
  'vitest/prefer-vi-mocked': 'warn',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-awaited-expect-poll.md
  'vitest/require-awaited-expect-poll': 'error',

  // `RuleTester` registers its own tests
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-hook.md
  'vitest/require-hook': ['error', { allowedFunctionCalls: ['ruleTester.run'] }],

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-local-test-context-for-concurrent-snapshots.md
  'vitest/require-local-test-context-for-concurrent-snapshots': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-mock-type-parameters.md
  'vitest/require-mock-type-parameters': 'error',

  // requiring an explicit timeout on every test is too noisy
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-test-timeout.md
  'vitest/require-test-timeout': 'off',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-to-throw-message.md
  'vitest/require-to-throw-message': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-top-level-describe.md
  'vitest/require-top-level-describe': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/valid-describe-callback.md
  'vitest/valid-describe-callback': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/valid-expect.md
  'vitest/valid-expect': 'error',

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/valid-expect-in-promise.md
  'vitest/valid-expect-in-promise': 'error',

  // describe titles can be functions, used to infer the name;
  // a variable title can't be typed without type information, so it is allowed
  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/valid-title.md
  'vitest/valid-title': ['error', { allowArguments: true, ignoreTypeOfDescribeName: true }],

  // https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/warn-todo.md
  'vitest/warn-todo': 'error',
};
