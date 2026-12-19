---
'@marcalexiei/eslint-config': patch
---

fix: match the peer ranges to the versions that work

- `@vitest/eslint-plugin` from 1.6.4, instead of 1.6.28
- `eslint-plugin-unicorn` from 78.0.0, instead of 81.0.2
- `typescript-eslint` from 8.73.0, instead of 8.76.0
- `eslint-import-resolver-typescript` from 4.2.1, instead of 4.0.0: older versions miss import errors
