import { defineConfig } from '@marcalexiei/oxfmt-config';
import prettierConfig from '@marcalexiei/prettier-config';
import { describe, expect, it } from 'vitest';

describe('formatters', () => {
  it('sets every Prettier option the same way in oxfmt', () => {
    expect(defineConfig()).toMatchObject(prettierConfig);
  });
});
