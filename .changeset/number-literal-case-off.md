---
'@marcalexiei/oxlint-config': patch
---

fix: turn off `unicorn/number-literal-case` in the `base` config

oxfmt writes hex digits in lowercase, which the rule reports, and oxlint has no
`hexadecimalValue` option to make the two agree.
