---
'@marcalexiei/eslint-config': patch
---

fix(vitest): allow a variable as the title in `valid-title`

Without type information the rule can't tell the variable is a string, so `it(title, ...)` in a loop was reported. `@marcalexiei/oxlint-config` already allows it.
