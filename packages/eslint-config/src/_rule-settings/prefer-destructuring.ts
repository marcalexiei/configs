import type { ESLintRules } from 'eslint/rules';

export const PREFER_DESTRUCTURING_RULE_SETTING: ESLintRules['prefer-destructuring'] = [
  'error',
  {
    array: true,
    object: true,
  },
  {
    enforceForRenamedProperties: false,
  },
];
