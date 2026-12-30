# @marcalexiei/eslint-config

## 9.3.0

### ✨ Features

- **import:** Allow dev dependencies in every JS and TS config file name of `eslint-doc-generator` ([#204](https://github.com/marcalexiei/configs/pull/204) by [@marcalexiei](https://github.com/marcalexiei))

  This adds `eslint-doc-generator.config.*`, `.config/eslint-doc-generatorrc.*`, and the `.cjs` and `.mjs` extensions.

## 9.2.0

### ✨ Features

- **vitest:** Turn `prefer-describe-function-title` back on ([#187](https://github.com/marcalexiei/configs/pull/187) by [@marcalexiei](https://github.com/marcalexiei))

  `@vitest/eslint-plugin` 1.6.29 fixes its autofix of calls that are not `describe`, so the peer range now starts there.

## 9.1.0

### ✨ Features

- **base:** Add `disableMaxStatementsConfig` ([#175](https://github.com/marcalexiei/configs/pull/175) by [@marcalexiei](https://github.com/marcalexiei))

  It turns off `max-lines`, `max-lines-per-function` and `max-statements`, like the export of the same name in `@marcalexiei/oxlint-config`.

### 🐛 Fixes

- **vitest:** Allow a variable as the title in `valid-title` ([#176](https://github.com/marcalexiei/configs/pull/176) by [@marcalexiei](https://github.com/marcalexiei))

  Without type information the rule can't tell the variable is a string, so `it(title, ...)` in a loop was reported. `@marcalexiei/oxlint-config` already allows it.

- **import:** Turn off `exports-last` ([#179](https://github.com/marcalexiei/configs/pull/179) by [@marcalexiei](https://github.com/marcalexiei))

  Most projects already turned it off: it moves exports away from the code they belong to.

- **import:** Accept `eslint-plugin-import-x` from 4.19.0 ([#175](https://github.com/marcalexiei/configs/pull/175) by [@marcalexiei](https://github.com/marcalexiei))

- Cover `.jsx` files in the vitest config and in the import settings ([#176](https://github.com/marcalexiei/configs/pull/176) by [@marcalexiei](https://github.com/marcalexiei))

- Match the peer ranges to the versions that work ([#178](https://github.com/marcalexiei/configs/pull/178) by [@marcalexiei](https://github.com/marcalexiei))

  - `@vitest/eslint-plugin` from 1.6.4, instead of 1.6.28
  - `eslint-plugin-unicorn` from 78.0.0, instead of 81.0.2
  - `typescript-eslint` from 8.73.0, instead of 8.76.0
  - `eslint-import-resolver-typescript` from 4.2.1, instead of 4.0.0: older versions miss import errors

### 🧹 Chores

- Move the package to https://github.com/marcalexiei/configs ([#175](https://github.com/marcalexiei/configs/pull/175) by [@marcalexiei](https://github.com/marcalexiei))

## 9.0.1

### Patch Changes

- [#232](https://github.com/marcalexiei/eslint-config/pull/232) [`3b09af5`](https://github.com/marcalexiei/eslint-config/commit/3b09af52e836df0c04217370cd3b668399c41b1f) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix(vitest): turn off `prefer-describe-function-title`

  Its autofix rewrites calls that are not `describe`, such as `ruleTester.run(rule.name, rule)`: https://github.com/vitest-dev/eslint-plugin-vitest/issues/1008

## 9.0.0

### Major Changes

- [#218](https://github.com/marcalexiei/eslint-config/pull/218) [`04392b4`](https://github.com/marcalexiei/eslint-config/commit/04392b45408db6593a009a9a5294ec239cc421ca) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(base)!: align the core rules with `@marcalexiei/oxlint-config`

  - Enable `accessor-pairs`, `complexity` (30), `func-name-matching`, `id-length`, `logical-assignment-operators`, `max-lines` (500), `max-lines-per-function` (200), `max-statements` (30), `no-div-regex`, `no-implicit-globals`, `no-unexpected-multiline`, `no-unused-labels`, `no-useless-constructor`, `no-warning-comments` and `sort-vars`
  - Turn off `max-lines`, `max-lines-per-function` and `max-statements` in test files
  - Report `no-alert`, `no-console` and `no-constant-condition` as errors
  - Use the default options of `array-callback-return`, `eqeqeq`, `func-names`, `getter-return` and `no-return-assign`
  - `new-cap` no longer allows `Immutable.Map`, `Immutable.Set` and `Immutable.List`
  - `prefer-destructuring` also applies to assignments
  - Enable `@typescript-eslint/no-useless-constructor`

- [#219](https://github.com/marcalexiei/eslint-config/pull/219) [`babe2df`](https://github.com/marcalexiei/eslint-config/commit/babe2df3b0edcaa03ce635effc8c262386461532) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(import)!: align the `import-x` rules with `@marcalexiei/oxlint-config`

  - Enable `default`, `namespace`, `exports-last`, `max-dependencies` (30), `no-anonymous-default-export`, `no-named-as-default`, `no-named-as-default-member` and `unambiguous`
  - Turn off `default`, `namespace` and `no-named-as-default-member` in the TypeScript config: the compiler checks them
  - Turn off `unambiguous` in the TypeScript config: it reports ambient declaration files
  - Enable `no-namespace`, except for `zod`
  - Drop the `@eslint-react/kit/prefer-namespace-import` rule: React is imported through named imports
  - Parse imported `.mts` and `.cts` files with the TypeScript parser

- [#221](https://github.com/marcalexiei/eslint-config/pull/221) [`840f1ba`](https://github.com/marcalexiei/eslint-config/commit/840f1ba806b67a00a28a875a61c9c2fad22ccd27) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(react)!: align the React rules with `@marcalexiei/oxlint-config`

  - Enable `react-x/globals`, `react-x/immutability`, `react-x/purity` and `react-x/no-direct-mutation-state`
  - Allow named function expressions in `prefer-arrow-callback`, so `memo(function Name() {})` keeps its display name

- [#220](https://github.com/marcalexiei/eslint-config/pull/220) [`30b0c9b`](https://github.com/marcalexiei/eslint-config/commit/30b0c9b18fb89ead66d2088c8be5237322779a1d) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(typescript)!: align the typescript-eslint rules with `@marcalexiei/oxlint-config`

  - Enable `ban-tslint-comment`, `consistent-return`, `no-import-type-side-effects`, `no-useless-default-assignment`, `promise-function-async` and `require-array-sort-compare`
  - Enable `no-misused-promises`, flagging every union with a promise in conditionals
  - Enable `switch-exhaustiveness-check`, accepting a `default` case as exhaustive
  - Enable `no-non-null-assertion` and turn off `non-nullable-type-assertion-style`, which conflicts with it
  - Turn off `explicit-module-boundary-types`: `explicit-function-return-type` covers it

- [#222](https://github.com/marcalexiei/eslint-config/pull/222) [`3fb5056`](https://github.com/marcalexiei/eslint-config/commit/3fb5056b1ff29f6ef14a7d2515c4b4ce5d5e4dd7) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(base)!: add `eslint-plugin-unicorn` with the rules enabled in `@marcalexiei/oxlint-config`

  - Add `eslint-plugin-unicorn` as a peer dependency: `^81.0.2`
  - Update peer dependency requirement: `eslint` ➡️ `^10.4.0`
  - Require Node.js `^22.13 || >=24`
  - Enable the unicorn rules enabled by the oxlint base config, plus `unicorn/import-style` in the React config
  - Turn off `unicorn/no-useless-undefined`, which conflicts with `consistent-return` and `array-callback-return`
  - Use lowercase hex digits in `unicorn/number-literal-case`, matching Prettier
  - Turn off the unicorn rules that typescript-eslint rules already cover in the TypeScript config
  - Turn off `no-negated-condition`, handled by `unicorn/no-negated-condition`
  - `no-restricted-exports` no longer restricts `default`, which conflicts with `unicorn/prefer-export-from`
  - `no-restricted-properties` no longer restricts `isNaN`, `isFinite` and `Math.pow`, handled by `unicorn/prefer-number-properties` and `prefer-exponentiation-operator`

- [#215](https://github.com/marcalexiei/eslint-config/pull/215) [`3fb9e21`](https://github.com/marcalexiei/eslint-config/commit/3fb9e21d64a7ca7cc27737a30eda4c33e728f85c) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat!: support the latest typescript-eslint and import-x

  - Update peer dependency requirements
    - `typescript-eslint` ➡️ `^8.76.0`
    - `eslint-plugin-import-x` ➡️ `^4.20.3`
  - Enable `@typescript-eslint/no-generated-empty-object-type`, `@typescript-eslint/no-unsafe-class-instance-assignment` and `@typescript-eslint/no-unsafe-enum-assignment`
  - Enable `import-x/no-self-package-import`
  - Replace the deprecated `@typescript-eslint/no-loop-func` with the core `no-loop-func`
  - Drop the deprecated `@typescript-eslint/no-restricted-imports`, which had no options and reported nothing
  - Move `@eslint-react/kit` and `@typescript-eslint/utils` to `dependencies`: the React config imports them at runtime

- [#216](https://github.com/marcalexiei/eslint-config/pull/216) [`4c9a065`](https://github.com/marcalexiei/eslint-config/commit/4c9a065fa730be821775f084c84694d5141c2c2b) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(vitest)!: enable the new `@vitest/eslint-plugin` rules

  - Update the `@vitest/eslint-plugin` peer dependency requirement to `^1.6.28`
  - Enable `no-unneeded-async-expect-function`, `prefer-called-with`, `prefer-each`, `prefer-equality-matcher`, `prefer-mock-return-shorthand`, `prefer-to-have-been-called-times`, `require-awaited-expect-poll` and `require-hook`
  - Leave `prefer-called-once` and `require-test-timeout` off

- [#217](https://github.com/marcalexiei/eslint-config/pull/217) [`4350b17`](https://github.com/marcalexiei/eslint-config/commit/4350b17f6d3391ef16e6ff705683afbe24823116) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(vitest)!: align the vitest rules with `@marcalexiei/oxlint-config`

  - Enable `no-alias-methods`, `no-large-snapshots`, `no-test-prefixes`, `no-test-return-statement`, `prefer-called-times`, `prefer-describe-function-title`, `prefer-snapshot-hint`, `prefer-strict-equal`, `prefer-to-be`, `prefer-to-be-object` and `require-top-level-describe`
  - Enable the padding rules, except `padding-around-all` and `padding-around-expect-groups`
  - Report `no-focused-tests` as a warning and `warn-todo` as an error
  - Allow function `describe` titles in `valid-title`

### Minor Changes

- [#229](https://github.com/marcalexiei/eslint-config/pull/229) [`5e35689`](https://github.com/marcalexiei/eslint-config/commit/5e35689c379a53c12ae0a9316d1e2f94ce2e46f2) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: export each config by name as well as default, like `@marcalexiei/oxlint-config`

  ```js
  import { baseConfig } from '@marcalexiei/eslint-config/base';
  ```

## 8.0.0

### Major Changes

- [#192](https://github.com/marcalexiei/eslint-config/pull/192) [`dfa220a`](https://github.com/marcalexiei/eslint-config/commit/dfa220af83326a62a65e884ffe752222cc8c5ee5) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(import)!: support `eslint-plugin-import-x@4.18`
  - `import-x/extensions` now requires `.js`, `.mjs` and `.cjs` extensions on relative imports, so ESM specifiers like `./foo.js` resolving to `foo.ts` are allowed. Extensionless relative imports of JavaScript files are now reported.
  - `import-x/extensions` sets `ignorePackages: true`: package subpaths such as `pkg/sub` are not checked
  - Update peer dependency requirement: `eslint-plugin-import-x` ➡️ `^4.18.1`
  - Turn off the new `import-x/avoid-*` rules

## 7.0.0

### Major Changes

- [#161](https://github.com/marcalexiei/eslint-config/pull/161) [`fe23fd9`](https://github.com/marcalexiei/eslint-config/commit/fe23fd9e6f3a17dff3b5ed61c625dca150d1d17c) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(react): update to eslint-plugin-react-\*@5

- [#150](https://github.com/marcalexiei/eslint-config/pull/150) [`96e0cc7`](https://github.com/marcalexiei/eslint-config/commit/96e0cc78ecb2bdb71558a2107ea8e3eaa9ca6f19) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(react): drop `react-hooks` config

- [#150](https://github.com/marcalexiei/eslint-config/pull/150) [`96e0cc7`](https://github.com/marcalexiei/eslint-config/commit/96e0cc78ecb2bdb71558a2107ea8e3eaa9ca6f19) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(react)!: rely only on `@eslint-react` packages

## 6.0.0

### Major Changes

- [#144](https://github.com/marcalexiei/eslint-config/pull/144) [`8cce3fa`](https://github.com/marcalexiei/eslint-config/commit/8cce3fa891aede213c41c70d83fb8def9c9b93fc) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat!: support `eslint@10`
  - Drop support for `eslint@9`
  - Update peer dependencies requirements
    - `@vitest/eslint-plugin` ➡️ `^1.6.0"`
    - `eslint-import-resolver-typescript` ➡️ `^4.0.0`
    - `eslint-plugin-import-x` ➡️ `^4.16.2`
    - `eslint-plugin-react-hooks` ➡️ `^7`
    - `eslint-plugin-react-hooks-extra` ➡️ `^2.13.0`
    - `eslint-plugin-react-x` ➡️ `^2.13.0`
    - `typescript-eslint` ➡️ `^8.57.0`

### Minor Changes

- [#144](https://github.com/marcalexiei/eslint-config/pull/144) [`8cce3fa`](https://github.com/marcalexiei/eslint-config/commit/8cce3fa891aede213c41c70d83fb8def9c9b93fc) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: add support for Node@25

## 5.0.0

### Major Changes

- [#125](https://github.com/marcalexiei/eslint-config/pull/125) [`6ea03f3`](https://github.com/marcalexiei/eslint-config/commit/6ea03f3908fc31f94b0075845e4f1a5c8e66071a) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(import)!: enable `alphabetize`

- [#121](https://github.com/marcalexiei/eslint-config/pull/121) [`42239a5`](https://github.com/marcalexiei/eslint-config/commit/42239a52445a9556efdeccb23f76bef32f18fa23) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(peerDeps)!: require `eslint` ^9.39.0 and `typescript-eslint` ^8.48

- [#115](https://github.com/marcalexiei/eslint-config/pull/115) [`38bf0eb`](https://github.com/marcalexiei/eslint-config/commit/38bf0eb5b70f8ff19711bbec990bbd9ba01816a1) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(vitest)!: enable additional rules
  - `consistent-each-for`
  - `no-conditional-expect`
  - `no-conditional-in-test`
  - `no-conditional-tests`
  - `no-duplicate-hooks`
  - `no-focused-tests`
  - `no-interpolation-in-snapshots`
  - `no-mocks-import`
  - `no-standalone-expect`
  - `prefer-called-exactly-once-with`
  - `prefer-comparison-matcher`
  - `prefer-expect-resolves`
  - `prefer-expect-type-of`
  - `prefer-hooks-in-order`
  - `prefer-hooks-on-top`
  - `prefer-import-in-mock`
  - `prefer-mock-promise-shorthand`
  - `prefer-spy-on`
  - `prefer-strict-boolean-matchers`
  - `prefer-to-contain`
  - `prefer-to-have-length`
  - `prefer-todo`
  - `prefer-vi-mocked`
  - `require-to-throw-message`
  - `valid-expect-in-promise`
  - `warn-todo`

### Minor Changes

- [#133](https://github.com/marcalexiei/eslint-config/pull/133) [`3da0bc3`](https://github.com/marcalexiei/eslint-config/commit/3da0bc3900517c5687addc6a91f6529b242401e0) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(react-hooks): support `eslint-plugin-react-hooks` v7

- [#117](https://github.com/marcalexiei/eslint-config/pull/117) [`9d6e7bc`](https://github.com/marcalexiei/eslint-config/commit/9d6e7bc2cdd91e2939b1b6be93d084da821a7282) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(base & typescript): enable `no-unused-private-class-members` rule

- [#130](https://github.com/marcalexiei/eslint-config/pull/130) [`bd182ae`](https://github.com/marcalexiei/eslint-config/commit/bd182aeb74e9bc7f507e2a30377c54e4fc5894c7) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix(typescript): disable `@typescript-eslint/no-useless-default-assignment` due to bugs, might be enabled in the future

### Patch Changes

- [#109](https://github.com/marcalexiei/eslint-config/pull/109) [`fbb7dd7`](https://github.com/marcalexiei/eslint-config/commit/fbb7dd721d59fe2f2c603f7c144e08773e4a1544) Thanks [@marcalexiei](https://github.com/marcalexiei)! - docs: refine "Typescript + React" caution message

## 4.2.0

### Minor Changes

- [#106](https://github.com/marcalexiei/eslint-config/pull/106) [`10b7e90`](https://github.com/marcalexiei/eslint-config/commit/10b7e90156411de107dd85ee5806af581a869068) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(base): enable `preserve-caught-error` rule

- [#104](https://github.com/marcalexiei/eslint-config/pull/104) [`f568aa5`](https://github.com/marcalexiei/eslint-config/commit/f568aa54d527f453f9aaa1c98c0cd8fa72f07777) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(typescript): enable `no-floating-promises`

## 4.1.0

### Minor Changes

- [#98](https://github.com/marcalexiei/eslint-config/pull/98) [`7d75081`](https://github.com/marcalexiei/eslint-config/commit/7d750810b3d65bb5dbc32eaae412ddc8fb26c3f3) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(import): add `knip` configs to `import-x/no-extraneous-dependencies` `devDependencies` option

## 4.0.0

### Major Changes

- [#90](https://github.com/marcalexiei/eslint-config/pull/90) [`56649c5`](https://github.com/marcalexiei/eslint-config/commit/56649c5a23d39ebc7507a066715a994285428cdc) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(react)!: support eslint-plugin-react-(x|hooks-extra) 2

### Minor Changes

- [#92](https://github.com/marcalexiei/eslint-config/pull/92) [`838c122`](https://github.com/marcalexiei/eslint-config/commit/838c122c5d9b49de8883bacaed0f280c11fbc503) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(import): add `.eslint-doc-generatorrc.js` to `import-x/no-extraneous-dependencies` `devDependencies` option

## 3.2.0

### Minor Changes

- [#87](https://github.com/marcalexiei/eslint-config/pull/87) [`4f43376`](https://github.com/marcalexiei/eslint-config/commit/4f4337629e5e8497cf92fca43fe8751e564b892a) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(import): refine `import-x/no-extraneous-dependencies` files for `devDependencies` settings

### Patch Changes

- [#82](https://github.com/marcalexiei/eslint-config/pull/82) [`a04a38c`](https://github.com/marcalexiei/eslint-config/commit/a04a38cd14c47b92831b1cb93e39c106104834d9) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix(react): react configs should work only on tsx like files, using js files throws an error

- [#86](https://github.com/marcalexiei/eslint-config/pull/86) [`1b4bdbd`](https://github.com/marcalexiei/eslint-config/commit/1b4bdbdcf129c432809cc458bff7eb531f4ba285) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix: avoid exposing internal rules strict type

## 3.1.1

### Patch Changes

- [#77](https://github.com/marcalexiei/eslint-config/pull/77) [`58b9106`](https://github.com/marcalexiei/eslint-config/commit/58b9106c2e6db4b1585e4dfbd2d4aaa0ed81b0e8) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix(react): improve rule configuration

## 3.1.0

### Minor Changes

- [#67](https://github.com/marcalexiei/eslint-config/pull/67) [`48f3aa4`](https://github.com/marcalexiei/eslint-config/commit/48f3aa4f14acf804959556f6ead5880b5307e804) Thanks [@marcalexiei](https://github.com/marcalexiei)! - docs: use `defineConfig` from `eslint` in examples and code snippets

### Patch Changes

- [#69](https://github.com/marcalexiei/eslint-config/pull/69) [`40e17f6`](https://github.com/marcalexiei/eslint-config/commit/40e17f6331d67d2af82bcf01cffdcf2192073bfb) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix(react): use consistent type imports

## 3.0.1

### Patch Changes

- [`7ecf618`](https://github.com/marcalexiei/eslint-config/commit/7ecf618f278505e7a0574a6bab5fbc0451f55b23) Thanks [@marcalexiei](https://github.com/marcalexiei)! - docs(README): update badge style and add lint badge

## 3.0.0

### Major Changes

- [`9a7c1c7`](https://github.com/marcalexiei/eslint-config/commit/9a7c1c7eac0eadf78fa5a692af0bc060cc710280) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat!: replace `eslint-plugin-react` with `eslint-plugin-react-{x,hooks-extra}`

  Refines rules of react and react-hooks by using <https://eslint-react.xyz>.
  Notable changes:
  - enforce `React` namespace import
  - configure relevant rules from core plugin (<https://eslint-react.xyz/docs/rules/overview#x-rules>)
  - add more check on hooks (<https://eslint-react.xyz/docs/rules/overview#hooks-extra-rules>)

### Minor Changes

- [`93dc467`](https://github.com/marcalexiei/eslint-config/commit/93dc46782db1d5abe04a5fe650cefab40adc5b76) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(base): enable `no-negated-condition`

### Patch Changes

- [`bb93172`](https://github.com/marcalexiei/eslint-config/commit/bb93172ba975631623bde7568a8f17536ff82cff) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix(base): disable resolution for commonjs modules

- [`013f172`](https://github.com/marcalexiei/eslint-config/commit/013f172b2db58ac12232d1bad847e64407e936eb) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix(base): remove `with` from `no-restricted-syntax`

- [`3362a72`](https://github.com/marcalexiei/eslint-config/commit/3362a72bf080eed4fbfa6accaeae22fdd15ce5e8) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix(base): refine label related rules

## 2.1.1

### Patch Changes

- [`842875a`](https://github.com/marcalexiei/eslint-config/commit/842875ab2fc7a85cea6e5080ca8967a959965d1c) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix(typescript): disable `no-unsafe-type-assertion`

## 2.1.0

### Minor Changes

- [#45](https://github.com/marcalexiei/eslint-config/pull/45) [`07f14c0`](https://github.com/marcalexiei/eslint-config/commit/07f14c0e7d83c8789bb77050c85d4f9f79e98c99) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(typescript): refine rules config

- [#48](https://github.com/marcalexiei/eslint-config/pull/48) [`ace386a`](https://github.com/marcalexiei/eslint-config/commit/ace386a582b9e8c8a4dfe03adbae4ffcaf8fa274) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(base): restructure rules settings following new eslint structure

## 2.0.3

### Patch Changes

- [`fd9bb14`](https://github.com/marcalexiei/eslint-config/commit/fd9bb144fae4f6686547769064cbb4f35e6bb274) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix: consistent `files` minimatch management

## 2.0.2

### Patch Changes

- [`0d04bc0`](https://github.com/marcalexiei/eslint-config/commit/0d04bc0e045c7b156991177675ce1c39fbc736e2) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix(vitest): improve `files` match

## 2.0.1

### Patch Changes

- [`06d6e73`](https://github.com/marcalexiei/eslint-config/commit/06d6e7349f9b95f6b70188c278aa7607235851fc) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix(stylelistic-issues): update configuration to modern standard

- [`15a3fe7`](https://github.com/marcalexiei/eslint-config/commit/15a3fe76520e5f29bd046bf2d8b26e43d68b43c8) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix(typescript): resolve conflicts between `non-nullable-type-assertion`

## 2.0.0

### Major Changes

- [`5d52b45`](https://github.com/marcalexiei/eslint-config/commit/5d52b45676688e284429c278b7085ab172236d36) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: enable naming-convention

- [`328cdbd`](https://github.com/marcalexiei/eslint-config/commit/328cdbdae323aed5365ffb1ffd10511ea7ed6691) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat!: remove node 18 support, add node 24 support

- [#38](https://github.com/marcalexiei/eslint-config/pull/38) [`ef6e870`](https://github.com/marcalexiei/eslint-config/commit/ef6e8707239dce4c1d78efacbd86cb66b09f32a5) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat(base)!: linterOptions.reportUnusedDisableDirectives should be an error instead of warning

- [#29](https://github.com/marcalexiei/eslint-config/pull/29) [`74d9e92`](https://github.com/marcalexiei/eslint-config/commit/74d9e92389408f8a6d3e1b37f8b5a5b46784b624) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat!: support eslint-plugin-import-x@4 and eslint-import-resolver-typescript@4

### Minor Changes

- [#35](https://github.com/marcalexiei/eslint-config/pull/35) [`485ee80`](https://github.com/marcalexiei/eslint-config/commit/485ee800ba14241d14d952cda29fb068e7118d67) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: add vitest export

### Patch Changes

- [#41](https://github.com/marcalexiei/eslint-config/pull/41) [`c803172`](https://github.com/marcalexiei/eslint-config/commit/c803172280f6a8c74c4f4ef1df9022d7bd74841b) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix(import): avoid empty lines inside groups

## 1.0.0

### Major Changes

- [`2b31b27`](https://github.com/marcalexiei/eslint-config/commit/2b31b276bf4015e87a6553e45875e626d08d39a4) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: Initial release
