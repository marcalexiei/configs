import type { MyModel } from './models';

const asd: MyModel = { boh: true };

// eslint-disable-next-line no-console
console.info(asd.boh);

export enum MyEnumWithFunnyThings {
  THANOS = 'good',
  AVENGERS = 'bad',
}

export function pippo(): number {
  return 1;
}
