import type { Linter } from 'eslint';
import eslintJsxPlugin from 'eslint-plugin-react-jsx';
import eslintReactPlugin from 'eslint-plugin-react-x';
import eslintPluginUnicorn from 'eslint-plugin-unicorn';

import { ALL_TS_EXTENSIONS_MINIMATCH } from '../_utils/extensions.js';

import { CUSTOM_RULES } from './rules-custom.js';
import { JSX_RULES } from './rules-jsx.js';
import { REACT_RULES } from './rules-react.js';

const reactConfig: Linter.Config = {
  ...CUSTOM_RULES,
  name: '@marcalexiei/eslint-config/react',
  files: [ALL_TS_EXTENSIONS_MINIMATCH],
  plugins: {
    ...CUSTOM_RULES.plugins,
    'react-x': eslintReactPlugin,
    'react-jsx': eslintJsxPlugin,
    unicorn: eslintPluginUnicorn,
  },
  rules: {
    ...CUSTOM_RULES.rules,
    ...JSX_RULES,
    ...REACT_RULES,

    // `memo(function Name() {})` is how a wrapped component gets its display name
    // https://eslint.org/docs/latest/rules/prefer-arrow-callback
    'prefer-arrow-callback': ['error', { allowNamedFunctions: true, allowUnboundThis: true }],

    // named imports, as in the React docs; namespace imports are left to import-x/no-namespace
    // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/import-style.md
    'unicorn/import-style': [
      'error',
      { styles: { react: { default: false, named: true, namespace: true } } },
    ],
  },
};

export { reactConfig, reactConfig as default };
