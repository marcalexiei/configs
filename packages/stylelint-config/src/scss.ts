import postcssScss from 'postcss-scss';
import type { Config } from 'stylelint';

import { expectKebabCase } from './_expect-kebab-case.ts';
import plugins from './_plugin.ts';
import baseConfig from './base.ts';

const config: Config = {
  ...baseConfig,

  customSyntax: postcssScss,
  plugins: ['stylelint-order', 'stylelint-scss', ...plugins],

  rules: {
    ...baseConfig.rules,

    // These only work on plain CSS; some have a `scss` counterpart below.
    'annotation-no-unknown': null,
    'at-charset-rule-no-invalid': null,
    'at-rule-descriptor-no-unknown': null,
    'at-rule-descriptor-value-no-unknown': null,
    'at-rule-no-unknown': null,
    'at-rule-prelude-no-invalid': null,
    'comment-no-empty': null,
    'declaration-property-value-no-unknown': null,
    'function-no-unknown': null,
    'media-feature-name-value-no-unknown': null,
    'media-query-no-invalid': null,
    'no-descending-specificity': null,
    'no-duplicate-selectors': null,
    'property-no-unknown': null,
    'relative-selector-nesting-notation': null,
    'selector-no-invalid': null,
    'selector-no-qualifying-type': null,
    'selector-no-unmatchable': null,
    'value-no-invalid': null,

    // Adapted to Sass
    'order/order': [
      [
        'custom-properties',
        { type: 'at-rule', name: 'extend' },
        // before the declarations, so a declaration can override the mixin
        { type: 'at-rule', name: 'include', hasBlock: false },
        'declarations',
        'rules',
      ],
    ],
    'at-rule-disallowed-list': [['import']],
    'import-notation': 'string',
    'length-zero-no-unit': [
      true,
      { ignore: ['custom-properties'], ignorePreludeOfAtRules: ['function', 'mixin'] },
    ],
    'nesting-selector-no-missing-scoping-root': [true, { ignoreAtRules: ['mixin'] }],
    'no-invalid-position-at-import-rule': [true, { ignoreAtRules: ['use', 'forward'] }],
    'no-invalid-position-declaration': [true, { ignoreAtRules: ['mixin'] }],
    'string-no-newline': true,

    // Problems
    'scss/at-each-key-value-single-line': true,
    'scss/at-extend-no-missing-placeholder': true,
    'scss/at-if-no-null': true,
    'scss/at-mixin-no-risky-nesting-selector': true,
    'scss/at-rule-no-unknown': true,
    'scss/comment-no-empty': true,
    'scss/declaration-nested-properties-no-divided-groups': true,
    'scss/declaration-property-value-no-unknown': true,
    'scss/dimension-no-non-numeric-values': true,
    'scss/dollar-variable-no-missing-interpolation': true,
    'scss/dollar-variable-no-namespaced-assignment': true,
    'scss/function-calculation-no-interpolation': true,
    'scss/function-no-unknown': true,
    'scss/function-quote-no-quoted-strings-inside': true,
    'scss/function-unquote-no-unquoted-strings-inside': true,
    'scss/no-duplicate-dollar-variables': true,
    'scss/no-duplicate-load-rules': true,
    'scss/no-duplicate-mixins': true,
    'scss/no-global-function-names': true,
    'scss/no-unused-private-members': true,
    'scss/property-no-unknown': true,

    // Conventions
    'scss/at-function-pattern': [
      '^(-?[a-z][a-z0-9]*)(-[a-z0-9]+)*$',
      { message: expectKebabCase('function name') },
    ],
    'scss/at-mixin-argumentless-call-parentheses': 'never',
    'scss/at-mixin-pattern': [
      '^(-?[a-z][a-z0-9]*)(-[a-z0-9]+)*$',
      { message: expectKebabCase('mixin name') },
    ],
    'scss/at-root-no-redundant': true,
    'scss/at-rule-conditional-no-parentheses': true,
    'scss/at-use-no-redundant-alias': true,
    'scss/at-use-no-unnamespaced': true,
    'scss/block-no-redundant-nesting': true,
    'scss/comment-no-loud': true,
    'scss/declaration-nested-properties': 'never',
    // not `order/order`: it would also report the `$i: $i + 1` that ends a loop
    'scss/dollar-variable-first-in-block': [
      true,
      {
        ignore: ['comments'],
        except: ['root', 'at-rule', 'function', 'mixin', 'if-else', 'loops'],
      },
    ],
    'scss/dollar-variable-pattern': [
      '^(-?[a-z][a-z0-9]*)(-[a-z0-9]+)*$',
      { message: expectKebabCase('variable name') },
    ],
    'scss/function-color-channel': true,
    'scss/load-no-partial-leading-underscore': true,
    'scss/load-partial-extension': 'never',
    'scss/map-keys-quotes': 'always',
    'scss/percent-placeholder-pattern': [
      '^(-?[a-z][a-z0-9]*)(-[a-z0-9]+)*$',
      { message: expectKebabCase('placeholder name') },
    ],
    'scss/selector-no-redundant-nesting-selector': true,
    'scss/selector-no-union-class-name': true,

    // Off: left to the formatter
    'scss/at-else-closing-brace-newline-after': null,
    'scss/at-else-closing-brace-space-after': null,
    'scss/at-else-empty-line-before': null,
    'scss/at-else-if-parentheses-space-before': null,
    'scss/at-function-parentheses-space-before': null,
    'scss/at-if-closing-brace-newline-after': null,
    'scss/at-if-closing-brace-space-after': null,
    'scss/at-mixin-parentheses-space-before': null,
    'scss/dollar-variable-colon-newline-after': null,
    'scss/dollar-variable-colon-space-after': null,
    'scss/dollar-variable-colon-space-before': null,
    'scss/dollar-variable-empty-line-after': null,
    'scss/dollar-variable-empty-line-before': null,
    'scss/double-slash-comment-empty-line-before': null,
    'scss/double-slash-comment-whitespace-inside': null,
    'scss/operator-no-newline-after': null,
    'scss/operator-no-newline-before': null,
    'scss/operator-no-unspaced': null,

    // Off: handled by another rule
    'scss/function-color-relative': null, // scss/no-global-function-names
    'scss/partial-no-import': null, // at-rule-disallowed-list
    'scss/selector-class-pattern': null, // selector-class-pattern

    // Off: both styles are fine
    'scss/at-function-named-arguments': null,
    'scss/at-mixin-named-arguments': null,
    'scss/double-slash-comment-inline': null,
    'scss/media-feature-value-dollar-variable': null,
    'scss/selector-nest-combinators': null,

    // Off: only a library needs `!default`
    'scss/dollar-variable-default': null,

    // Off: bans every Sass variable
    'scss/no-dollar-variables': null,
  },
};

export default config;
