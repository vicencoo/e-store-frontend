import { MouseEventHandler } from 'react';

export type ManagementCardProps = {
  name: string;
  text?: string;
  buttonName?: string;
  totalItems?: number | string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};
