import type { Config } from 'stylelint';

import { expectKebabCase } from './_expect-kebab-case.ts';
import plugins from './_plugin.ts';
import { PROPERTY_GROUPS } from './_property-groups.ts';

const config: Config = {
  reportDescriptionlessDisables: true,
  reportInvalidScopeDisables: true,
  reportNeedlessDisables: true,
  reportUnscopedDisables: true,

  plugins: ['stylelint-order', ...plugins],

  rules: {
    // Problems
    'annotation-no-unknown': true,
    'at-charset-rule-no-invalid': true,
    'at-rule-descriptor-no-unknown': true,
    'at-rule-descriptor-value-no-unknown': true,
    'at-rule-no-deprecated': true,
    'at-rule-no-unknown': true,
    'at-rule-prelude-no-invalid': [true, { ignoreAtRules: ['media'] }],
    'block-no-empty': true,
    'color-no-invalid-hex': true,
    'comment-no-empty': true,
    'custom-property-no-missing-var-function': true,
    'declaration-block-no-duplicate-custom-properties': true,
    'declaration-block-no-duplicate-properties': [
      true,
      { ignore: ['consecutive-duplicates-with-different-syntaxes'] },
    ],
    'declaration-block-no-shorthand-property-overrides': true,
    'declaration-property-value-keyword-no-deprecated': true,
    'declaration-property-value-no-unknown': true,
    'font-family-no-duplicate-names': true,
    'font-family-no-missing-generic-family-keyword': true,
    'function-calc-no-unspaced-operator': true,
    'function-linear-gradient-no-nonstandard-direction': true,
    'function-no-unknown': true,
    'keyframe-block-no-duplicate-selectors': true,
    'keyframe-declaration-no-important': true,
    'media-feature-name-no-unknown': true,
    'media-feature-name-value-no-unknown': true,
    'media-query-no-invalid': true,
    'media-type-no-deprecated': true,
    'named-grid-areas-no-invalid': true,
    'nesting-selector-no-missing-scoping-root': true,
    'no-descending-specificity': true,
    'no-duplicate-at-import-rules': true,
    'no-duplicate-selectors': true,
    'no-empty-source': true,
    'no-invalid-double-slash-comments': true,
    'no-invalid-position-at-import-rule': true,
    'no-invalid-position-declaration': true,
    'no-irregular-whitespace': true,
    'no-unknown-custom-media': true,
    'property-no-deprecated': true,
    'property-no-unknown': true,
    'selector-anb-no-unmatchable': true,
    'selector-no-deprecated': true,
    'selector-no-invalid': true,
    'selector-no-unmatchable': true,
    'selector-pseudo-class-no-unknown': true,
    'selector-pseudo-element-no-unknown': true,
    'selector-type-no-unknown': [true, { ignore: ['custom-elements'] }],
    'string-no-newline': [true, { ignore: ['at-rule-preludes', 'declaration-values'] }],
    'syntax-string-no-invalid': true,
    'unit-no-unknown': true,
    'value-no-invalid': true,

    // Conventions
    'alpha-value-notation': [
      'percentage',
      {
        exceptProperties: [
          'opacity',
          'fill-opacity',
          'flood-opacity',
          'stop-opacity',
          'stroke-opacity',
        ],
      },
    ],
    'at-rule-no-vendor-prefix': true,
    'block-no-redundant-nested-style-rules': true,
    'color-function-alias-notation': 'without-alpha',
    'color-function-notation': 'modern',
    'color-hex-length': 'short',
    'container-name-pattern': [
      '^(--)?([a-z][a-z0-9]*)(-[a-z0-9]+)*$',
      { message: expectKebabCase('container name') },
    ],
    'custom-media-pattern': [
      '^([a-z][a-z0-9]*)(-[a-z0-9]+)*$',
      { message: expectKebabCase('custom media query name') },
    ],
    'custom-property-pattern': [
      '^([a-z][a-z0-9]*)(-[a-z0-9]+)*$',
      { message: expectKebabCase('custom property name') },
    ],
    'declaration-block-no-redundant-longhand-properties': true,
    'display-notation': 'short',
    'font-family-name-quotes': 'always-where-recommended',
    'function-name-case': 'lower',
    'function-url-quotes': 'always',
    'hue-degree-notation': 'angle',
    'import-notation': 'url',
    'keyframe-selector-notation': 'percentage-unless-within-keyword-only-block',
    'keyframes-name-pattern': [
      '^([a-z][a-z0-9]*)(-[a-z0-9]+)*$',
      { message: expectKebabCase('keyframe name') },
    ],
    'layer-name-pattern': [
      '^([a-z][a-z0-9]*)([.-][a-z0-9]+)*$',
      { message: expectKebabCase('layer name') },
    ],
    'length-zero-no-unit': [true, { ignore: ['custom-properties'] }],
    'lightness-notation': 'percentage',
    'media-feature-name-no-vendor-prefix': true,
    'media-feature-range-notation': 'context',
    'number-max-precision': 4,
    'order/order': [['custom-properties', 'declarations', 'rules']],
    'order/properties-order': [PROPERTY_GROUPS, { unspecified: 'bottomAlphabetical' }],
    'property-no-vendor-prefix': true,
    'relative-selector-nesting-notation': 'implicit',
    'selector-class-pattern': [
      '^([a-z][a-z0-9]*)(-[a-z0-9]+)*$',
      { message: expectKebabCase('class selector') },
    ],
    'selector-id-pattern': [
      '^([a-z][a-z0-9]*)(-[a-z0-9]+)*$',
      { message: expectKebabCase('id selector') },
    ],
    'selector-no-vendor-prefix': true,
    'selector-not-notation': 'complex',
    'selector-pseudo-element-colon-notation': 'double',
    'selector-type-case': 'lower',
    'shorthand-property-no-redundant-values': true,
    'value-keyword-case': 'lower',
    'value-no-vendor-prefix': [true, { ignoreValues: ['box', 'inline-box'] }],

    // Limits
    '@marcalexiei/motion-no-preference': true,
    '@marcalexiei/theme-no-missing-property': true,
    'declaration-no-important': true,
    'declaration-property-value-disallowed-list': { '/^transition/': [/\ball\b/] },
    'font-weight-notation': 'numeric',
    'function-url-no-scheme-relative': true,
    'function-url-scheme-allowed-list': [['data', 'https']],
    'max-nesting-depth': 3,
    'no-unknown-animations': true,
    'no-unknown-custom-properties': true,
    'selector-max-compound-selectors': 4,
    'selector-max-id': 0,
    'selector-no-qualifying-type': [true, { ignore: ['attribute', 'class'] }],
    'time-min-milliseconds': 100,
    'value-type-custom-property-required-list': [
      ['color'],
      { ignoreValues: ['currentcolor', 'transparent'] },
    ],

    // Off: left to the formatter
    'at-rule-empty-line-before': null,
    'comment-empty-line-before': null,
    'comment-whitespace-inside': null,
    'custom-property-empty-line-before': null,
    'declaration-empty-line-before': null,
    'rule-empty-line-before': null,
    'selector-attribute-quotes': null,

    // Off: colors live in custom properties, where any notation is fine
    'color-hex-alpha': null,
    'color-named': null,
    'color-no-hex': null,

    // Off: handled by another rule
    'order/properties-alphabetical-order': null, // order/properties-order

    // Off: custom properties read better grouped by purpose
    'order/custom-properties-alphabetical-order': null,

    // Off: physical and flow-relative layouts are both fine
    'property-layout-mappings': null,
    'unit-layout-mappings': null,
    'value-keyword-layout-mappings': null,

    // Off: `selector-max-compound-selectors` and `selector-max-id` are limit enough
    'selector-max-attribute': null,
    'selector-max-class': null,
    'selector-max-combinators': null,
    'selector-max-pseudo-class': null,
    'selector-max-specificity': null,
    'selector-max-type': null,
    'selector-max-universal': null,
  },
};

export default config;
