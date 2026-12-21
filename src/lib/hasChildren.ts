import { isValidElement, type ReactElement, type ReactNode } from 'react';

const hasChildren = (
  element: ReactNode,
): element is ReactElement<{ children: ReactNode | ReactNode[] }> =>
  isValidElement<{ children?: ReactNode }>(element) &&
  (Boolean(element.props.children) ||
    element.props.children === 0 ||
    element.props.children === BigInt(0));

export default hasChildren;
