---
'@marcalexiei/oxlint-config': patch
---

fix: allow a variable as the title in `vitest/valid-title`

oxlint can't tell the variable is a string without type information, so `it(title, ...)` in a
loop was reported.
