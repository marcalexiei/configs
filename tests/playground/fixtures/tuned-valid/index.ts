import * as z from 'zod';

import './style.css';

const schema = z.object({
  tags: z.array(z.optional(z.nullable(z.string()))),
});

function label(kind: 'first' | 'second'): string {
  switch (kind) {
    case 'first':
      return 'one';
    case 'second':
      return 'two';
    default:
      throw new Error('unknown kind');
  }
}

function isFirst(kind: 'first' | 'second' | 'third'): boolean {
  switch (kind) {
    case 'first':
      return true;
    default:
      return false;
  }
}

function second(_: string, value: number): number {
  return value;
}

export { isFirst, label, schema, second };
