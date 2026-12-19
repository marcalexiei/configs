import { useCallback, useEffect, useState } from 'react';
import type { JSX } from 'react';

import { TestComponent } from './TestComponent';

export function AnotherComponent(): JSX.Element {
  const [foo, setFoo] = useState('');

  useEffect(() => {
    foo.trim();
  }, [foo]);

  const handleClick = useCallback(() => {
    setFoo('ciao');
  }, []);

  return (
    <>
      <span>{foo}</span>
      <button onClick={handleClick}>edit foo</button>
      <TestComponent itemList={[]} />
    </>
  );
}
