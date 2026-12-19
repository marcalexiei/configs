import { Fragment } from 'react';
import type { JSX } from 'react';

export function TestFragment(): JSX.Element {
  return <Fragment>fragment</Fragment>;
}

export function TestAnotherFragment(): JSX.Element {
  return <Fragment>another fragment</Fragment>;
}
