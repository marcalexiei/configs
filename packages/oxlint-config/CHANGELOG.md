# @marcalexiei/oxlint-config

## 1.13.3

### 🐛 Fixes

- **import:** Turn off `exports-last` ([#179](https://github.com/marcalexiei/configs/pull/179) by [@marcalexiei](https://github.com/marcalexiei))

  Most projects already turned it off: it moves exports away from the code they belong to.

### 🧹 Chores

- Move the package to https://github.com/marcalexiei/configs ([#175](https://github.com/marcalexiei/configs/pull/175) by [@marcalexiei](https://github.com/marcalexiei))

## 1.13.2

### Patch Changes

- [#172](https://github.com/marcalexiei/void-0-configs/pull/172) [`14985db`](https://github.com/marcalexiei/void-0-configs/commit/14985db7710bccf56846e09e1a098e3eb1ece429) - fix: allow a variable as the title in `vitest/valid-title`
  
  oxlint can't tell the variable is a string without type information, so `it(title, ...)` in a
  loop was reported.

## 1.13.1

### Patch Changes

- [#170](https://github.com/marcalexiei/void-0-configs/pull/170) [`e57c055`](https://github.com/marcalexiei/void-0-configs/commit/e57c055db646d80d697b61ace1f3bc41aae256ab) - fix: turn off `unicorn/number-literal-case` in the `base` config
  
  oxfmt writes hex digits in lowercase, which the rule reports, and oxlint has no
  `hexadecimalValue` option to make the two agree.

## 1.13.0

### Minor Changes

- [#168](https://github.com/marcalexiei/void-0-configs/pull/168) [`50b17d3`](https://github.com/marcalexiei/void-0-configs/commit/50b17d3a90c0c2e6923d41bf2116b95de812e94f) - feat: align rule options with `@marcalexiei/eslint-config`
  
  - `base`: `no-cond-assign` reports every assignment in a condition, `no-unsafe-optional-chaining`
    reports arithmetic on optional chains, and `valid-typeof` requires string literals
  - `base`: `import/unambiguous` skips `.d.ts` files, and `import/no-unassigned-import` is off
  - `typescript`: `switch-exhaustiveness-check` accepts a `default` case for unions, and
    `unicorn/no-useless-undefined` is off, since it conflicts with `typescript/consistent-return`
  - `vitest`: `valid-title` is on, allowing functions as `describe` titles

## 1.12.1

### Patch Changes

- [#164](https://github.com/marcalexiei/void-0-configs/pull/164) [`868c092`](https://github.com/marcalexiei/void-0-configs/commit/868c092532154642e5c5019a018c6566d9896851) - fix: stop turning on `typeCheck` from the `typescript` config
  
  Set `options.typeCheck` to `true` in your own config to keep it.

## 1.12.0

### Minor Changes

- [#162](https://github.com/marcalexiei/void-0-configs/pull/162) [`826e8ae`](https://github.com/marcalexiei/void-0-configs/commit/826e8aedf26a919e95c516fcc0c7d039d1dd481e) - feat: turn on `typeAware` and `typeCheck` from the `typescript` config
  
  `oxlint` now also reports TypeScript compiler errors. Set `options.typeCheck` to `false` in your
  own config to opt out.

- [#162](https://github.com/marcalexiei/void-0-configs/pull/162) [`826e8ae`](https://github.com/marcalexiei/void-0-configs/commit/826e8aedf26a919e95c516fcc0c7d039d1dd481e) - feat: report unused disable directives from the `base` config
  
  `baseConfig` sets `options.reportUnusedDisableDirectives` to `error`. Lower it in your own
  config to opt out.

## 1.11.0

### Minor Changes

- [#157](https://github.com/marcalexiei/void-0-configs/pull/157) [`65e6d29`](https://github.com/marcalexiei/void-0-configs/commit/65e6d2964c837ce29a2564d9007df58bc1dd9898) - feat: turn on four vitest padding rules
  
  The `vitest` config now sets four padding rules to `error`, all fixed by `oxlint --fix`:
  `vitest/padding-around-after-each-blocks`, `vitest/padding-around-before-all-blocks`,
  `vitest/padding-around-before-each-blocks` and `vitest/padding-around-describe-blocks`.

- [#151](https://github.com/marcalexiei/void-0-configs/pull/151) [`ecf6b6a`](https://github.com/marcalexiei/void-0-configs/commit/ecf6b6aa51247d7e019f7789cd66377d85825eab) - feat!: support oxlint >= 1.96 and oxlint-tsgolint >= 7.0.2008
  
  The configs now set rules that only oxlint 1.96 knows, and older releases reject the config, so
  the `oxlint` peer range moves from `>=1.94.0 <2` to `>=1.96.0 <2`. `oxlint-tsgolint` moves from
  `>=7.0.2007 <8` to `>=7.0.2008 <8`, the minimum oxlint 1.96 accepts: bump both together.
  
  The `typescript` config now sets `typescript/no-unsafe-class-instance-assignment` to `error`.

- [#158](https://github.com/marcalexiei/void-0-configs/pull/158) [`b55f2cf`](https://github.com/marcalexiei/void-0-configs/commit/b55f2cffd303a903b58ab307cce97cbedf8feabd) - feat!: move the DOM-only unicorn rules from `base` to `dom`
  
  `baseConfig` no longer sets these rules, which only apply to browser code; `domConfig` sets
  them instead. Add `domConfig` wherever the code uses the DOM to keep them:
  
  - `unicorn/no-document-cookie`
  - `unicorn/prefer-add-event-listener`
  - `unicorn/prefer-classlist-toggle`
  - `unicorn/prefer-dom-node-append`
  - `unicorn/prefer-dom-node-dataset`
  - `unicorn/prefer-dom-node-remove`
  - `unicorn/prefer-dom-node-text-content`
  - `unicorn/prefer-keyboard-event-key`
  - `unicorn/prefer-query-selector`
  - `unicorn/require-post-message-target-origin`

### Patch Changes

- [#158](https://github.com/marcalexiei/void-0-configs/pull/158) [`b55f2cf`](https://github.com/marcalexiei/void-0-configs/commit/b55f2cffd303a903b58ab307cce97cbedf8feabd) - fix: stop setting `import/extensions`, which reports nothing without options
  
  The README lists it under "Rules left to you".

- [#158](https://github.com/marcalexiei/void-0-configs/pull/158) [`b55f2cf`](https://github.com/marcalexiei/void-0-configs/commit/b55f2cffd303a903b58ab307cce97cbedf8feabd) - docs: fix README recipes
  
  - The `node/no-top-level-await` recipe also turns off `unicorn/prefer-top-level-await`, which
    rejected every alternative to top-level `await`.
  - The Vitest override also matches `.spec.tsx` and `.test.tsx` files.
  - The `lint:ci` script adds `--deny-warnings`, so a committed `it.only` fails CI.

- [#158](https://github.com/marcalexiei/void-0-configs/pull/158) [`b55f2cf`](https://github.com/marcalexiei/void-0-configs/commit/b55f2cffd303a903b58ab307cce97cbedf8feabd) - fix: report each problem once when `base` and `typescript` are combined
  
  - `typescript` turns off `unicorn/prefer-includes`, `unicorn/prefer-array-find`,
    `unicorn/no-this-assignment` and `unicorn/no-static-only-class`, which duplicate
    `typescript/prefer-includes`, `typescript/prefer-find`, `typescript/no-this-alias` and
    `typescript/no-extraneous-class`, and `typescript/no-var-requires`, which duplicates
    `typescript/no-require-imports`.
  - `base` drops `isNaN`, `isFinite` and `Math.pow` from `no-restricted-properties`:
    `unicorn/prefer-number-properties` and `prefer-exponentiation-operator` already report them.

- [#158](https://github.com/marcalexiei/void-0-configs/pull/158) [`b55f2cf`](https://github.com/marcalexiei/void-0-configs/commit/b55f2cffd303a903b58ab307cce97cbedf8feabd) - fix: turn off `vitest/prefer-todo`, which suggested the `.todo` that `vitest/warn-todo` rejects

## 1.10.0

### Minor Changes

- [#146](https://github.com/marcalexiei/void-0-configs/pull/146) [`e787aac`](https://github.com/marcalexiei/void-0-configs/commit/e787aacbbfeef48368029e22308f690f0281dfcf) - feat!: support oxlint >= 1.94 and oxlint-tsgolint >= 7.0.2007
  
  The `typescript` config now sets `typescript/no-misused-promises` to
  `['error', { checksConditionals: { flagUnions: 'strict' } }]`, so `Promise<T> | T` used in a
  conditional is reported too. 1.94 is the first release that accepts the option and older ones
  reject the config, so the `oxlint` peer range moves from `>=1.90.0 <2` to `>=1.94.0 <2`.
  `oxlint-tsgolint` moves from `>=7.0.2005 <8` to `>=7.0.2007 <8`, the minimum oxlint 1.94
  accepts: bump both together.

## 1.9.0

### Minor Changes

- [#128](https://github.com/marcalexiei/void-0-configs/pull/128) [`84892e9`](https://github.com/marcalexiei/void-0-configs/commit/84892e99525959ddc865c9cdb702ae289597586b) - feat!: support oxlint >= 1.90 and oxlint-tsgolint >= 7.0.2005
  
  The `typescript` config now sets `typescript/no-unsafe-enum-assignment` to `error`. 1.90 is
  the first release that knows the rule and older ones reject the config, so the `oxlint` peer
  range moves from `>=1.86.0 <2` to `>=1.90.0 <2`. `oxlint-tsgolint` moves from `>=7.0.2003 <8`
  to `>=7.0.2005 <8`, the minimum oxlint 1.90 accepts: bump both together.

## 1.8.0

### Minor Changes

- [#123](https://github.com/marcalexiei/void-0-configs/pull/123) [`52859ec`](https://github.com/marcalexiei/void-0-configs/commit/52859ec7256f95caaf0142874af4ec0b12b4155f) - feat: ask for `async` and `await` over promise chains
  
  The `typescript` config sets `typescript/promise-function-async` to `error`: a function that
  returns a promise must be `async`, so it rejects instead of throwing. `oxlint --fix` fixes most
  reports. A stub that returns a value it already has is written `async () => Promise.resolve(x)`,
  so `unicorn/no-useless-promise-resolve-reject` is off there, and `promise/no-return-wrap` covers
  `then` callbacks instead.
  
  The `base` config sets `promise/prefer-await-to-then` to `error`.

- [#124](https://github.com/marcalexiei/void-0-configs/pull/124) [`9bc6e01`](https://github.com/marcalexiei/void-0-configs/commit/9bc6e01b31e91c1caa89b7f13835f6ed731989c1) - feat: name multiple snapshots and count calls with the matcher
  
  The `vitest` config sets two rules to `error`:
  
  - `vitest/prefer-snapshot-hint`: a test that takes more than one snapshot names each of them
  - `vitest/prefer-to-have-been-called-times`: `toHaveBeenCalledTimes(n)` over
    `expect(fn.mock.calls).toHaveLength(n)`

- [#125](https://github.com/marcalexiei/void-0-configs/pull/125) [`8d05f22`](https://github.com/marcalexiei/void-0-configs/commit/8d05f22b3ea80005d50eea717c3b0b7d8045747b) - feat: turn on four style rules
  
  - `base`: `unicorn/prefer-ternary` and `no-implicit-globals`, which also reports
    `declare function` in a global `.d.ts`
  - `vitest`: `vitest/padding-around-test-blocks` and `vitest/padding-around-after-all-blocks`,
    both fixed by `oxlint --fix`

## 1.7.0

### Minor Changes

- [#114](https://github.com/marcalexiei/void-0-configs/pull/114) [`cfbcff7`](https://github.com/marcalexiei/void-0-configs/commit/cfbcff7307bbd5a95af316959a0850542569a9f3) - feat: report mutation of props and state
  
  The `react` config sets `react/immutability` to `error`.

- [#117](https://github.com/marcalexiei/void-0-configs/pull/117) [`2081c29`](https://github.com/marcalexiei/void-0-configs/commit/2081c2924c3770be6adb2de79ccf2455183c144b) - feat: add `node` config
  
  Available at `@marcalexiei/oxlint-config/node`, it sets every rule of the `node` plugin. It
  reports mistakes in CommonJS and callback code, and leaves `node/no-sync`, `node/no-process-env`
  and `node/no-top-level-await` off.

- [#116](https://github.com/marcalexiei/void-0-configs/pull/116) [`8c9cd1b`](https://github.com/marcalexiei/void-0-configs/commit/8c9cd1b58a140f8145edb6d8520599a98d3ac2b8) - feat: add `react-perf` config
  
  Available at `@marcalexiei/oxlint-config/react-perf`, it sets every rule of the `react-perf`
  plugin. It is opt-in, for projects without React Compiler, and skips props of native elements.

### Patch Changes

- [#115](https://github.com/marcalexiei/void-0-configs/pull/115) [`1fcfbda`](https://github.com/marcalexiei/void-0-configs/commit/1fcfbdad4ce1527b0dc5e065c2c62e19237fd00c) - fix: stop applying size limits to test files
  
  The `vitest` config turns off `max-lines`, `max-lines-per-function` and `max-statements`,
  since a `describe` body counts as one function. `disableMaxStatementsConfig` is no longer
  needed in test overrides.

## 1.6.0

### Minor Changes

- [#98](https://github.com/marcalexiei/void-0-configs/pull/98) [`e8c3503`](https://github.com/marcalexiei/void-0-configs/commit/e8c3503b710d09367e34cae2c630504049ec6f2e) - feat: tune rules after linting real projects
  
  The `typescript` config must be listed after `base` and used with
  `typeAware: true`: it turns off `require-await`, `no-throw-literal`,
  `prefer-promise-reject-errors` and `promise/catch-or-return` in favour of their
  type-aware counterparts. The type-aware `require-await` accepts an `async`
  function without `await` when it returns a promise.
  
  - Off: `typescript/explicit-module-boundary-types`,
    `typescript/no-empty-interface`, `typescript/no-unsafe-type-assertion`,
    `oxc/missing-throw`, `no-inline-comments`
  - On: `logical-assignment-operators`, `func-name-matching`,
    `unicorn/no-negated-condition`
  - Relaxed: `import/no-namespace` (zod), `id-length` (`z`, `_`),
    `unicorn/max-nested-calls` (`max: 5`), `unicorn/switch-case-braces` (`avoid`),
    `import/no-unassigned-import` (style files), `vitest/require-hook`
    (`ruleTester.run`)

- [#97](https://github.com/marcalexiei/void-0-configs/pull/97) [`351881f`](https://github.com/marcalexiei/void-0-configs/commit/351881f0271c2bbc25ea05366f0cc48998c44247) - feat!: support oxlint >= 1.86 and oxlint-tsgolint >= 7.0.2003
  
  The `typescript` config sets `typescript/no-generated-empty-object-type`, which
  older releases reject.

- [#98](https://github.com/marcalexiei/void-0-configs/pull/98) [`e8c3503`](https://github.com/marcalexiei/void-0-configs/commit/e8c3503b710d09367e34cae2c630504049ec6f2e) - feat: add the `oxc` and `promise` plugins to the `base` config
  
  Every rule of the two plugins is set. Rules that ban language features, guess
  callbacks from their name or duplicate an existing rule are off.

- [#97](https://github.com/marcalexiei/void-0-configs/pull/97) [`351881f`](https://github.com/marcalexiei/void-0-configs/commit/351881f0271c2bbc25ea05366f0cc48998c44247) - feat: add `react` config
  
  Port of the `react` config of `@marcalexiei/eslint-config`, available at
  `@marcalexiei/oxlint-config/react`. List it after `base`: it overrides
  `prefer-arrow-callback` and `unicorn/import-style`, which makes named imports the
  only accepted way to import React.

- [#108](https://github.com/marcalexiei/void-0-configs/pull/108) [`22b0dd5`](https://github.com/marcalexiei/void-0-configs/commit/22b0dd51f6544ac8aff93ec854c61b202b6ef29f) - fix: stop reporting the same code twice
  
  Off, since another rule reports the same code: `no-duplicate-imports`,
  `unicorn/no-nested-ternary`, `unicorn/no-instanceof-array`,
  `unicorn/no-length-as-slice-end`, `unicorn/no-anonymous-default-export`,
  `typescript/prefer-ts-expect-error` and, in the `typescript` config,
  `unicorn/prefer-string-starts-ends-with` and `unicorn/no-unnecessary-await`.
  
  `no-implied-eval` is now `error` in the `base` config.

### Patch Changes

- [#108](https://github.com/marcalexiei/void-0-configs/pull/108) [`22b0dd5`](https://github.com/marcalexiei/void-0-configs/commit/22b0dd51f6544ac8aff93ec854c61b202b6ef29f) - fix: stop publishing source maps
  
  They pointed at sources that are not published.

- [#108](https://github.com/marcalexiei/void-0-configs/pull/108) [`22b0dd5`](https://github.com/marcalexiei/void-0-configs/commit/22b0dd51f6544ac8aff93ec854c61b202b6ef29f) - fix: stop setting rules that do nothing without options
  
  `id-denylist`, `id-match`, `no-restricted-globals`, `no-restricted-imports`,
  `typescript/no-restricted-types`, `react/forbid-dom-props`,
  `react/forbid-elements`, `vitest/no-restricted-matchers` and
  `vitest/no-restricted-vi-methods` are left to the consumer. Nothing changes in
  what is reported.

## 1.5.0

### Minor Changes

- [#77](https://github.com/marcalexiei/void-0-configs/pull/77) [`6ee5023`](https://github.com/marcalexiei/void-0-configs/commit/6ee5023894bd11a05914a6183caf01261d405ca6) - feat!: support oxlint >= 1.80 and oxlint-tsgolint >= 7.0.2001
  
  `oxlint-tsgolint` switched to a versioning scheme tracking TypeScript, so the peer
  range moves from `>=0.23.0 <1` to `>=7.0.2001 <8`. The `oxlint` range moves to
  `>=1.80.0 <2`: 1.80 is the first release that knows every rule this config sets,
  and pinning the range to the newest release would force a bump on consumers that
  have no reason to take one.

- [#81](https://github.com/marcalexiei/void-0-configs/pull/81) [`871c5dd`](https://github.com/marcalexiei/void-0-configs/commit/871c5dddd8550c74983efd908199c86e3b832ddc) - feat!: drop the `jest` plugin from the `vitest` config
  
  `plugins` is now `['vitest']` and every `jest/*` rule is gone. The `vitest`
  plugin already covers all of them except `jest/no-export`, which had no
  equivalent and is no longer reported.

- [#77](https://github.com/marcalexiei/void-0-configs/pull/77) [`6ee5023`](https://github.com/marcalexiei/void-0-configs/commit/6ee5023894bd11a05914a6183caf01261d405ca6) - feat: configure new oxlint rules
  
  Set all rules introduced by the latest oxlint release across the `base` and
  `vitest` configs:
  
  - `no-unreachable-loop`: `error`
  - `one-var`: `['error', 'never']`, since the default `always` would require
    combining declarations
  - `unicorn/explicit-timer-delay`: `error`
  - `unicorn/no-confusing-array-with`: `error`
  - `id-denylist`: `off`, it needs an explicit list of names to be useful
  - `vitest/padding-around-test-blocks`: `off`, matching its `jest` counterpart

### Patch Changes

- [#81](https://github.com/marcalexiei/void-0-configs/pull/81) [`871c5dd`](https://github.com/marcalexiei/void-0-configs/commit/871c5dddd8550c74983efd908199c86e3b832ddc) - fix: disable `vitest/prefer-to-be-falsy` and `vitest/prefer-to-be-truthy`
  
  They conflicted with `vitest/prefer-strict-boolean-matchers`: one rewrote
  `toBe(true)` to `toBeTruthy()` and the other rewrote it straight back. The
  strict matcher is the stronger assertion, so it is the one left enabled.

## 1.4.1

### Patch Changes

- [#57](https://github.com/marcalexiei/void-0-configs/pull/57) [`92727d5`](https://github.com/marcalexiei/void-0-configs/commit/92727d5339806ba0736f823f57d25467822481fd) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix: stop restricting `default` in `no-restricted-exports`

  `restrictedNamedExports: ['default']` conflicted with `unicorn/prefer-export-from`,
  which requires `export { default } from '...'` when re-exporting a default export.
  Only `then` is restricted now.

## 1.4.0

### Minor Changes

- [#55](https://github.com/marcalexiei/void-0-configs/pull/55) [`08ed247`](https://github.com/marcalexiei/void-0-configs/commit/08ed247955e2bdf97653adc96bc2aaa6aba66100) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: configure new oxlint rules

  Set all rules introduced by the latest oxlint release across the `base`,
  `typescript` and `vitest` configs, mirroring the decisions made in
  `@marcalexiei/eslint-config`.

- [#55](https://github.com/marcalexiei/void-0-configs/pull/55) [`08ed247`](https://github.com/marcalexiei/void-0-configs/commit/08ed247955e2bdf97653adc96bc2aaa6aba66100) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat!: support oxlint >= 1.72 and oxlint-tsgolint >= 0.23

- [#55](https://github.com/marcalexiei/void-0-configs/pull/55) [`08ed247`](https://github.com/marcalexiei/void-0-configs/commit/08ed247955e2bdf97653adc96bc2aaa6aba66100) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix: support new prefer-destructuring options format

## 1.3.2

### Patch Changes

- [#53](https://github.com/marcalexiei/void-0-configs/pull/53) [`3f0f723`](https://github.com/marcalexiei/void-0-configs/commit/3f0f7237335866300a1a1746671f68afdd9e28c8) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix: refine types

## 1.3.1

### Patch Changes

- [#32](https://github.com/marcalexiei/void-0-configs/pull/32) [`85d78c3`](https://github.com/marcalexiei/void-0-configs/commit/85d78c3570acbb20fbc339e63b7a130ce548985e) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix: correct types

## 1.3.0

### Minor Changes

- [#24](https://github.com/marcalexiei/void-0-configs/pull/24) [`066c6a3`](https://github.com/marcalexiei/void-0-configs/commit/066c6a37bf9ae2446d6f1c0e420ba547c10d3fa0) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: add `disableMaxStatementsConfig`

- [#25](https://github.com/marcalexiei/void-0-configs/pull/25) [`ae1e1f7`](https://github.com/marcalexiei/void-0-configs/commit/ae1e1f7439025ec2d2764b3616b51cfc8541a883) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: add jest compatible rules to `vitest` config

### Patch Changes

- [#31](https://github.com/marcalexiei/void-0-configs/pull/31) [`0cd87e4`](https://github.com/marcalexiei/void-0-configs/commit/0cd87e4868c55a5ebddc4a6305bf7b4a2e915703) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix: refine typescript rules

- [#22](https://github.com/marcalexiei/void-0-configs/pull/22) [`68f0945`](https://github.com/marcalexiei/void-0-configs/commit/68f0945fb2d9d86fd463c36b0ea56278f250f380) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix: disable `promise-function-async` to avoid conflicts with `require-await`

- [#24](https://github.com/marcalexiei/void-0-configs/pull/24) [`066c6a3`](https://github.com/marcalexiei/void-0-configs/commit/066c6a37bf9ae2446d6f1c0e420ba547c10d3fa0) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: refine base rules configuration

## 1.2.0

### Minor Changes

- [#16](https://github.com/marcalexiei/void-0-configs/pull/16) [`728c6c1`](https://github.com/marcalexiei/void-0-configs/commit/728c6c147fab6bad9ff7a952b6462f1404721490) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: add `vitest`

### Patch Changes

- [#18](https://github.com/marcalexiei/void-0-configs/pull/18) [`ca378e3`](https://github.com/marcalexiei/void-0-configs/commit/ca378e3991b69ca6667a33a35d30d97cdfaa8fbf) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix: correct peerDependencies version range

## 1.1.0

### Minor Changes

- [#12](https://github.com/marcalexiei/void-0-configs/pull/12) [`0e01f4b`](https://github.com/marcalexiei/void-0-configs/commit/0e01f4be060c44825bb19ec40d5a86b4303ca890) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: add `unicorn` rules

## 1.0.1

### Patch Changes

- [`8cc0c2c`](https://github.com/marcalexiei/void-0-configs/commit/8cc0c2c330b764e506fb8265058e24bdd9efa7ad) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix: version bump due to wrong OIDC config on oxlint-config

## 1.0.0

### Major Changes

- [#6](https://github.com/marcalexiei/void-0-configs/pull/6) [`9b8d3b6`](https://github.com/marcalexiei/void-0-configs/commit/9b8d3b6cb48d258ad55708defac80ef1d4e88a9b) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: initial release
