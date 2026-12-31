# `@marcalexiei/oxlint-config`

## Install

```sh
pnpm i --save-dev oxlint @marcalexiei/oxlint-config
```

With TypeScript:

```sh
pnpm i --save-dev oxlint oxlint-tsgolint @marcalexiei/oxlint-config
```

[`tsrs`](https://github.com/oxc-project/tsrs) 7.1.1 or later works in place of
`oxlint-tsgolint`. With both installed, oxlint uses `tsrs`.

## Usage

Each config is a separate entry point, to combine through `extends`.
`baseConfig` always comes first: the other configs override some of its rules.

`no-undef` is on, so declare where the code runs with `env`: without it, globals such as
`console` or `document` are reported as undefined.

### JavaScript

```ts
// oxlint.config.ts
import { baseConfig } from '@marcalexiei/oxlint-config/base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  env: {
    node: true,
  },
  extends: [baseConfig],
});
```

### TypeScript

```ts
import { baseConfig } from '@marcalexiei/oxlint-config/base';
import { typescriptConfig } from '@marcalexiei/oxlint-config/typescript';
import { defineConfig } from 'oxlint';

export default defineConfig({
  env: {
    node: true,
  },
  extends: [baseConfig, typescriptConfig],
});
```

`typescriptConfig` turns on `typeAware`, which runs the rules that need type information and
needs `oxlint-tsgolint` or `tsrs`. The config turns off the `base` rules that have a type aware
counterpart, such as `require-await` or `no-throw-literal`, so without it those checks would
not run at all.

See <https://oxc.rs/docs/guide/usage/linter/type-aware>

`typeCheck` is left to you. It also reports the errors of the TypeScript compiler, such as
assigning a string to a `number`, so `oxlint` fails on the code `tsc` would reject:

```ts
export default defineConfig({
  extends: [baseConfig, typescriptConfig],
  options: {
    typeCheck: true,
  },
});
```

> ⚠️ NOTE
> oxlint reads these options from the root config only. A config file in a subdirectory that
> extends `typescriptConfig` does not turn `typeAware` on: the `oxlint.config.ts` at the root
> has to extend it too.

### React

```ts
import { baseConfig } from '@marcalexiei/oxlint-config/base';
import { reactConfig } from '@marcalexiei/oxlint-config/react';
import { typescriptConfig } from '@marcalexiei/oxlint-config/typescript';
import { defineConfig } from 'oxlint';

export default defineConfig({
  env: {
    browser: true,
  },
  extends: [baseConfig, typescriptConfig, reactConfig],
});
```

> ⚠️ NOTE
> `reactConfig` overrides two `base` rules:
>
> - `unicorn/import-style`: default imports of React are reported, which together with
>   `import/no-namespace` leaves named imports (`import { useState } from 'react'`) as the
>   only accepted form, as [recommended by its documentation](https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html#removing-unused-react-imports)
> - `prefer-arrow-callback`: named functions are accepted as callbacks, so that
>   `memo(function Name() {})` can give a wrapped component its display name

### React perf

`reactPerfConfig` reports functions, objects, arrays and JSX created during render and passed
as props to a component, which make it re-render. It is opt-in: with React Compiler these
values are memoized for you. Props of native elements such as `<button>` are not reported.

```ts
import { baseConfig } from '@marcalexiei/oxlint-config/base';
import { reactConfig } from '@marcalexiei/oxlint-config/react';
import { reactPerfConfig } from '@marcalexiei/oxlint-config/react-perf';
import { typescriptConfig } from '@marcalexiei/oxlint-config/typescript';
import { defineConfig } from 'oxlint';

export default defineConfig({
  env: {
    browser: true,
  },
  extends: [baseConfig, typescriptConfig, reactConfig, reactPerfConfig],
});
```

### DOM

`domConfig` adds the `unicorn` rules that only make sense for code running in a browser, such
as `prefer-dom-node-append`, `prefer-query-selector` and `require-post-message-target-origin`.
`baseConfig` leaves them out, so add `domConfig` wherever the code uses the DOM.

```ts
import { baseConfig } from '@marcalexiei/oxlint-config/base';
import { domConfig } from '@marcalexiei/oxlint-config/dom';
import { defineConfig } from 'oxlint';

export default defineConfig({
  env: {
    browser: true,
  },
  extends: [baseConfig, domConfig],
});
```

### Node

`nodeConfig` adds the `node` plugin rules that catch mistakes in CommonJS and callback code,
such as `exports = {}` or a callback error that is never read. `node/no-sync`,
`node/no-process-env` and `node/no-top-level-await` stay off: scripts, servers and CLIs rely on
what they report.

```ts
import { baseConfig } from '@marcalexiei/oxlint-config/base';
import { nodeConfig } from '@marcalexiei/oxlint-config/node';
import { defineConfig } from 'oxlint';

export default defineConfig({
  env: {
    node: true,
  },
  extends: [baseConfig, nodeConfig],
});
```

A published library can turn `node/no-top-level-await` on for its sources, so that it can still
be loaded with `require(esm)`:

```ts
export default defineConfig({
  extends: [baseConfig, nodeConfig],
  overrides: [
    {
      files: ['src/**'],
      rules: {
        'node/no-top-level-await': 'error',
        // otherwise it reports the async IIFE that replaces top-level await
        'unicorn/prefer-top-level-await': 'off',
      },
    },
  ],
});
```

### Vitest

`vitestConfig` is meant for test files only, so it goes in `overrides`. It also turns off the
`baseConfig` size limits, since a `describe` body counts as one function.

```ts
import { baseConfig } from '@marcalexiei/oxlint-config/base';
import { typescriptConfig } from '@marcalexiei/oxlint-config/typescript';
import { vitestConfig } from '@marcalexiei/oxlint-config/vitest';
import { defineConfig } from 'oxlint';

export default defineConfig({
  env: {
    browser: true,
    node: true,
  },
  extends: [baseConfig, typescriptConfig],
  overrides: [
    {
      files: ['**/*.{spec,test}.{ts,tsx}'],
      ...vitestConfig,
    },
  ],
});
```

### Size limits

`baseConfig` limits the size of files and functions (`max-lines`, `max-lines-per-function`
and `max-statements`). `disableMaxStatementsConfig` turns the three rules off where the
limits get in the way, like generated code or scripts.

```ts
import { baseConfig, disableMaxStatementsConfig } from '@marcalexiei/oxlint-config/base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  env: {
    node: true,
  },
  extends: [baseConfig],
  overrides: [
    {
      files: ['scripts/**'],
      ...disableMaxStatementsConfig,
    },
  ],
});
```

### Rules left to you

Some rules report nothing until they are given options, so the configs do not set them.
Add the ones you need to your own `rules`:

| Config       | Rules                                                                                            |
| :----------- | :----------------------------------------------------------------------------------------------- |
| `base`       | `id-denylist`, `id-match`, `no-restricted-globals`, `no-restricted-imports`, `import/extensions` |
| `typescript` | `typescript/no-restricted-types`                                                                 |
| `react`      | `react/forbid-dom-props`, `react/forbid-elements`                                                |
| `vitest`     | `vitest/no-restricted-matchers`, `vitest/no-restricted-vi-methods`                               |

### Unused disable directives

A rule these configs turn off, or code that no longer breaks one, leaves `oxlint-disable`
comments that suppress nothing. `baseConfig` sets `reportUnusedDisableDirectives` to `error`,
so they are reported. Lower it in your own config while you clean them up:

```ts
export default defineConfig({
  extends: [baseConfig],
  options: {
    reportUnusedDisableDirectives: 'warn',
  },
});
```

Like the `typescriptConfig` options, oxlint reads it from the root config only.

## CI

Consider creating a `lint:ci` script so you can rely on `format` option with `github` value to generate better annotations for warning and errors.
`--deny-warnings` makes warnings fail the run: `vitest/no-focused-tests` is a warning so that
`it.only` still works while developing, but it should not pass CI.

```json
{
  "scripts": {
    "lint": "oxlint",
    "lint:ci": "oxlint --deny-warnings --format=github"
  }
}
```

```shell
pnpm run lint:ci
```

[Documentation reference](https://oxc.rs/docs/guide/usage/linter/ci.html#github-actions)
