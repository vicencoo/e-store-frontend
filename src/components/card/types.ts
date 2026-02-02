import { ReactNode } from 'react';

export type CardProps = {
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  px?: string;
  py?: string;
  width?: string;
  gap?: string;
  children: ReactNode;
};
