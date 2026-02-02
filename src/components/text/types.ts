import type { ReactNode, Ref } from 'react';

export type TextProps = {
  Tag?: any;
  text?: string | number;
  size?: string;
  font?: string;
  color?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  ref?: Ref<HTMLDivElement>;
  className?: string;
  children?: ReactNode;
};
