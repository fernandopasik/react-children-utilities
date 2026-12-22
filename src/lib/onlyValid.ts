import { isValidElement, type ReactNode } from 'react';
import deepFilter from './deepFilter.ts';

const onlyValid = (children: ReactNode | ReactNode[]): ReactNode[] =>
  deepFilter(children, (child) => isValidElement(child));

export default onlyValid;
