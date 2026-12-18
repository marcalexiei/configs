---
'@marcalexiei/oxlint-config': minor
---

feat: align rule options with `@marcalexiei/eslint-config`

- `base`: `no-cond-assign` reports every assignment in a condition, `no-unsafe-optional-chaining`
  reports arithmetic on optional chains, and `valid-typeof` requires string literals
- `base`: `import/unambiguous` skips `.d.ts` files, and `import/no-unassigned-import` is off
- `typescript`: `switch-exhaustiveness-check` accepts a `default` case for unions, and
  `unicorn/no-useless-undefined` is off, since it conflicts with `typescript/consistent-return`
- `vitest`: `valid-title` is on, allowing functions as `describe` titles
