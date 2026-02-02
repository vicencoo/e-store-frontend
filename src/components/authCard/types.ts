import { ReactNode } from 'react';

export type AuthCardProps = {
  errorMessage?: string;
  welcomeText?: string;
  text?: string;
  showLogo?: boolean;
  children?: ReactNode;
};
