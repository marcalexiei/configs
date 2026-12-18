import { describe, expect, it } from 'vitest';

const samples: Array<[string, number]> = [
  ['one', 1],
  ['two', 2],
];

describe('samples', () => {
  // oxlint-disable-next-line vitest/prefer-each -- a loop is what passes a variable title
  for (const [title, value] of samples) {
    it(title, () => {
      expect(value).toBeGreaterThan(0);
    });
  }
});
