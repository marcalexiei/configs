import { describe, expect, it } from 'vitest';

function measure(value: string): number {
  return value.length;
}

describe(measure, () => {
  it('counts characters', () => {
    expect(measure('abc')).toBe(3);
  });
});
