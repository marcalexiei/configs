import type { Linter } from 'eslint';
import type { rules } from 'eslint-plugin-import-x';

import type { PluginRulesRemapper } from '../_utils/plugin-rules-mapper.js';

type PluginRules = Omit<
  typeof rules,
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/prefer-namespace-import.md
  | 'prefer-namespace-import'

  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-rename-default.md
  | 'no-rename-default'
>;

type PluginRulesConfig = PluginRulesRemapper<'import-x', PluginRules>;

export const RULES_PLUGIN_IMPORT: Linter.RulesRecord = {
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-unresolved.md
  'import-x/no-unresolved': 'error',

  // ensure named imports coupled with named exports
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/named.md#when-not-to-use-it
  'import-x/named': 'error',

  // ensure default import coupled with default export
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/default.md
  'import-x/default': 'error',

  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/namespace.md
  'import-x/namespace': 'error',

  // Helpful warnings:

  // disallow invalid exports, e.g. multiple defaults
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/export.md
  'import-x/export': 'error',

  // do not allow a default import name to match a named export
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-named-as-default.md
  'import-x/no-named-as-default': 'error',

  // warn on accessing default export property names that are also named exports
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-named-as-default-member.md
  'import-x/no-named-as-default-member': 'error',

  // disallow use of jsdoc-marked-deprecated imports
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-deprecated.md
  'import-x/no-deprecated': 'off',

  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-empty-named-blocks.md
  'import-x/no-empty-named-blocks': 'error',

  // Forbid the use of extraneous packages
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-extraneous-dependencies.md
  // paths are treated both as absolute paths, and relative to process.cwd()
  'import-x/no-extraneous-dependencies': [
    'error',
    {
      optionalDependencies: false,
      includeTypes: true,
      devDependencies: [
        'test/**', // tape, common npm pattern
        'tests/**', // also common npm pattern
        'spec/**', // mocha, rspec-like pattern
        '**/__tests__/**', // jest pattern
        '**/__mocks__/**', // jest pattern
        'test.{js,jsx,ts,tsx}', // repos with a single test file
        'test-*.{js,jsx,ts,tsx}', // repos with multiple top-level test files
        '**/*{.,_}{test,spec}.{js,jsx,ts,tsx}', // tests where the extension or filename suffix denotes that it is a test

        '**/{rollup,rolldown,vite,vitest,tsdown}.config.{js,ts}',
        '**/{rollup,rolldown,vite,vitest,tsdown}.config.*.{js,ts}',

        '**/eslint.config.{js,ts}', // eslint config
        // eslint doc generator config: every name cosmiconfig looks for
        '**/eslint-doc-generator.config.{js,ts,cjs,mjs}',
        '**/{.,.config/}eslint-doc-generatorrc.{js,ts,cjs,mjs}',

        '**/knip.{js,ts}', // knip
        '**/knip.config.{js,ts}', // knip
      ],
    },
  ],

  // Forbid mutable exports
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-mutable-exports.md
  'import-x/no-mutable-exports': 'error',

  // Module systems:

  // disallow require()
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-commonjs.md
  'import-x/no-commonjs': 'error',

  // disallow AMD require/define
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-amd.md
  'import-x/no-amd': 'error',

  // No Node.js builtin modules
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-nodejs-modules.md
  'import-x/no-nodejs-modules': 'off',

  // Style guide:

  // disallow non-import statements appearing before import statements
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/first.md
  'import-x/first': 'error',

  // disallow non-import statements appearing before import statements
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/imports-first.md
  // deprecated: use `import/first`
  'import-x/imports-first': 'off',

  // disallow duplicate imports
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-duplicates.md
  'import-x/no-duplicates': 'error',

  // Used together with @typescript-eslint/consistent-type-imports
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/consistent-type-specifier-style.md
  'import-x/consistent-type-specifier-style': ['error', 'prefer-top-level'],

  // zod documents the namespace import as the way to import it
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-namespace.md
  'import-x/no-namespace': ['error', { ignore: ['zod', 'zod/**'] }],

  // Ensure consistent use of file extension within the import path
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/extensions.md
  'import-x/extensions': [
    'error',
    'always',
    {
      // an exports subpath (`pkg/sub`) cannot take an extension
      ignorePackages: true,
      pattern: {
        ts: 'never',
        tsx: 'never',
        // ESM specifiers: `./foo.js` may point to `foo.ts`
        js: 'always',
        mjs: 'always',
        cjs: 'always',
        json: 'always',
      },
    },
  ],

  // Require a newline after the last import/require in a group
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/newline-after-import.md
  'import-x/newline-after-import': 'error',

  // Require modules with a single export to use a default export
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/prefer-default-export.md
  'import-x/prefer-default-export': 'off',

  // Restrict which files can be imported in a given folder
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-restricted-paths.md
  'import-x/no-restricted-paths': 'off',

  // Forbid modules to have too many dependencies
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/max-dependencies.md
  'import-x/max-dependencies': ['error', { max: 30 }],

  // Forbid import of modules using absolute paths
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-absolute-path.md
  'import-x/no-absolute-path': 'error',

  // Forbid require() calls with expressions
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-dynamic-require.md
  'import-x/no-dynamic-require': 'error',

  // prevent importing the submodules of other modules
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-internal-modules.md
  'import-x/no-internal-modules': [
    'off',
    {
      allow: [],
    },
  ],

  // Warn if a module could be mistakenly parsed as a script
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/unambiguous.md
  'import-x/unambiguous': 'error',

  // Forbid Webpack loader syntax in imports
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-webpack-loader-syntax.md
  'import-x/no-webpack-loader-syntax': 'error',

  // Prevent unassigned imports
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-unassigned-import.md
  // importing for side effects is perfectly acceptable, if you need side effects.
  'import-x/no-unassigned-import': 'off',

  // Prevent importing the default as if it were named
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-named-default.md
  'import-x/no-named-default': 'error',

  // Reports if a module's default export is unnamed
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-anonymous-default-export.md
  'import-x/no-anonymous-default-export': 'error',

  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/exports-last.md
  // forces exports away from the code they belong to
  'import-x/exports-last': 'off',

  // Reports when named exports are not grouped together in a single export declaration
  // or when multiple assignments to CommonJS module.exports or exports object are present
  // in a single file.
  // https://github.com/un-ts/eslint-plugin-import-x/blob/44a038c06487964394b1e15b64f3bd34e5d40cde/docs/rules/group-exports.md
  'import-x/group-exports': 'off',

  // forbid default exports. this is a terrible rule, do not use it.
  // https://github.com/un-ts/eslint-plugin-import-x/blob/44a038c06487964394b1e15b64f3bd34e5d40cde/docs/rules/no-default-export.md
  'import-x/no-default-export': 'off',

  // Prohibit named exports. this is a terrible rule, do not use it.
  // https://github.com/un-ts/eslint-plugin-import-x/blob/1ec80fa35fa1819e2d35a70e68fb6a149fb57c5e/docs/rules/no-named-export.md
  'import-x/no-named-export': 'off',

  // Forbid a module from importing itself
  // https://github.com/un-ts/eslint-plugin-import-x/blob/44a038c06487964394b1e15b64f3bd34e5d40cde/docs/rules/no-self-import.md
  'import-x/no-self-import': 'error',

  // Forbid a package from importing itself through its own `exports` map
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-self-package-import.md
  'import-x/no-self-package-import': 'error',

  // Forbid cyclical dependencies between modules
  // https://github.com/un-ts/eslint-plugin-import-x/blob/d81f48a2506182738409805f5272eff4d77c9348/docs/rules/no-cycle.md
  'import-x/no-cycle': 'error',

  // Ensures that there are no useless path segments
  // https://github.com/un-ts/eslint-plugin-import-x/blob/ebafcbf59ec9f653b2ac2a0156ca3bcba0a7cf57/docs/rules/no-useless-path-segments.md
  'import-x/no-useless-path-segments': ['error', { commonjs: false }],

  // dynamic imports require a leading comment with a webpackChunkName
  // https://github.com/un-ts/eslint-plugin-import-x/blob/ebafcbf59ec9f653b2ac2a0156ca3bcba0a7cf57/docs/rules/dynamic-import-chunkname.md
  'import-x/dynamic-import-chunkname': [
    'off',
    {
      importFunctions: [],
      webpackChunknameFormat: '[0-9a-zA-Z-_/.]+',
    },
  ],

  // Use this rule to prevent imports to folders in relative parent paths.
  // https://github.com/un-ts/eslint-plugin-import-x/blob/c34f14f67f077acd5a61b3da9c0b0de298d20059/docs/rules/no-relative-parent-imports.md
  'import-x/no-relative-parent-imports': 'off',

  // Reports modules without any exports, or with unused exports
  // https://github.com/un-ts/eslint-plugin-import-x/blob/f63dd261809de6883b13b6b5b960e6d7f42a7813/docs/rules/no-unused-modules.md
  'import-x/no-unused-modules': [
    'off',
    {
      ignoreExports: [],
      missingExports: true,
      unusedExports: true,
    },
  ],

  // Reports the use of import declarations with CommonJS exports in any module except for the main module.
  // https://github.com/un-ts/eslint-plugin-import-x/blob/1012eb951767279ce3b540a4ec4f29236104bb5b/docs/rules/no-import-module-exports.md
  'import-x/no-import-module-exports': [
    'error',
    {
      exceptions: [],
    },
  ],

  // Use this rule to prevent importing packages through relative paths.
  // https://github.com/un-ts/eslint-plugin-import-x/blob/1012eb951767279ce3b540a4ec4f29236104bb5b/docs/rules/no-relative-packages.md
  'import-x/no-relative-packages': 'error',

  // Forbid authoring of barrel files
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/avoid-barrel-files.md
  'import-x/avoid-barrel-files': 'off',

  // Forbid importing barrel files
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/avoid-importing-barrel-files.md
  'import-x/avoid-importing-barrel-files': 'off',

  // Forbid namespace imports
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/avoid-namespace-import.md
  'import-x/avoid-namespace-import': 'off',

  // Forbid re-exporting * from a module
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/avoid-re-export-all.md
  'import-x/avoid-re-export-all': 'off',

  // ensure absolute imports are above relative imports and that unassigned imports are ignored
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/order.md
  'import-x/order': [
    'error',
    {
      groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
      alphabetize: {
        order: 'asc',
        caseInsensitive: false,
      },
      named: { enabled: true, export: false },
      'newlines-between': 'always',
    },
  ],
} satisfies PluginRulesConfig;
