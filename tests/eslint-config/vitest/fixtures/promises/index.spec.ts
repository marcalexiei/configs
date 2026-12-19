import { beforeAll, describe } from 'vitest';

declare function anAsyncFunction(...args: Array<unknown>): Promise<void>;

describe('promises', () => {
  beforeAll(() => {
    // should trigger @typescript-eslint/no-floating-promises
    anAsyncFunction('...', () => {});

    void anAsyncFunction('...', () => {});

    (async (): Promise<void> => {
      await anAsyncFunction('...', () => {});
    })().catch(() => {});
  });
});
