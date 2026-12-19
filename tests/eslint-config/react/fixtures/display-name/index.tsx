import { forwardRef } from 'react';

export const DisplayNameComponent = forwardRef<HTMLDivElement>((_, ref) => (
  <div ref={ref}>DisplayNameComponent</div>
));
